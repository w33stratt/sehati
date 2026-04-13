import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPengoperasianTuksDocumentType } from '@app/core/models/gen/beritaAcaraPengoperasianTuksDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PengoperasianTuks } from '@app/core/models/gen/pengoperasianTuks';
import { PengoperasianTuksDocumentType } from '@app/core/models/gen/pengoperasianTuksDocumentType';
import { PengoperasianTuksStatus } from '@app/core/models/gen/pengoperasianTuksStatus';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPengoperasianTuks.service';
import { PengoperasianTuksService } from '@app/core/services/sehati/pengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPengoperasianTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-pengoperasian-tuks-document.config';
import {
  getAllPengoperasianTuksDocumentTypes,
  getPengoperasianTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/pengoperasian-tuks-document.config';
import { getAllTuksDocumentTypesForPengoperasian } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tuks-view',
  templateUrl: './pengoperasian-tuks-view.component.html',
  styleUrls: ['./pengoperasian-tuks-view.component.less'],
})
export class PengoperasianTuksViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PengoperasianTuks;
  documents: Partial<DocumentUploadConfiguration<PengoperasianTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPengoperasianTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.pengoperasianTuksService.downloadAsync.bind(this.pengoperasianTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPengoperasian();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PengoperasianTuksDocumentType = PengoperasianTuksDocumentType;
  PengoperasianTuksStatus = PengoperasianTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPengoperasianTuksService,
    private tuksService: TuksService,
    private pengoperasianTuksService: PengoperasianTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengoperasianTuksService.getAsync(id, {
      queryType: 'view',
    });
    let fetchTuks$ = (tuksId: number) =>
      tuksId
        ? this.tuksService.getAsync(tuksId, { queryType: 'full' })
        : of(null);

    fetchEntity$
      .pipe(
        switchMap((entity) => {
          return fetchTuks$(entity.fkTuksId).pipe(
            map((tuks) => {
              return {
                entity: entity,
                tuks: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tuks }) => {
        let permit = entity;
        permit.tuks = tuks;

        this.permit = permit;

        this.documents = getPengoperasianTuksDocumentConfigurations(
          this.pengoperasianTuksService,
          permit.documents,
          getAllPengoperasianTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPengoperasianTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPengoperasianTuksDocumentType.SuratIjin]
        );

        this.showPreviousPermit &&
          this.fetchPreviousPermitDocument(permit.beritaAcara.fkSourceTuksId);
      });
  }

  fetchPreviousPermitDocument(id: number) {
    this.tuksService.getPermitDocumentAsync(id).subscribe((document) => {
      this.previousPermitDocument = document;
    });
  }

  downloadFile(upload: Upload, downloadFn: (folder: string, file: string, query?: Query) => Observable<any>): void {
    let urlParts = upload.url.split('/');
    downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload, downloadFn: (folder: string, file: string, query?: Query) => Observable<any>): void {
    let modal = this.modalService.create<DocumentPreviewComponent>({
      nzTitle: 'Lihat Dokumen',
      nzContent: DocumentPreviewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
      nzStyle: { top: '20px' },
    });

    let instance = modal.getContentComponent();
    instance.isLoading = true;
    instance.download$ = downloadFn(
      upload.url.split('/')[0],
      upload.url.split('/')[1],
      null
    );
    instance.download$.subscribe({
      next: (data) => {
        instance.blob = data;
        instance.isLoading = false;
      },
      error: () => {
        instance.isLoading = false;
      },
    });
  }
}
