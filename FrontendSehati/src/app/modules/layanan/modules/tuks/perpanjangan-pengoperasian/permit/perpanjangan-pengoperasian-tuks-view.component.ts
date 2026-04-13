import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPengoperasianTuksDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPengoperasianTuks } from '@app/core/models/gen/perpanjanganPengoperasianTuks';
import { PerpanjanganPengoperasianTuksDocumentType } from '@app/core/models/gen/perpanjanganPengoperasianTuksDocumentType';
import { PerpanjanganPengoperasianTuksStatus } from '@app/core/models/gen/perpanjanganPengoperasianTuksStatus';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service';
import { PerpanjanganPengoperasianTuksService } from '@app/core/services/sehati/perpanjanganPengoperasianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pengoperasian-tuks-document.config';
import {
  getAllPerpanjanganPengoperasianTuksDocumentTypes,
  getPerpanjanganPengoperasianTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/perpanjangan-pengoperasian-tuks-document.config';
import { getAllTuksDocumentTypesForPerpanjanganPengoperasian } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoperasian-tuks-view',
  templateUrl: './perpanjangan-pengoperasian-tuks-view.component.html',
  styleUrls: ['./perpanjangan-pengoperasian-tuks-view.component.less'],
})
export class PerpanjanganPengoperasianTuksViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PerpanjanganPengoperasianTuks;
  documents: Partial<DocumentUploadConfiguration<PerpanjanganPengoperasianTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.perpanjanganPengoperasianTuksService.downloadAsync.bind(this.perpanjanganPengoperasianTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPerpanjanganPengoperasian();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PerpanjanganPengoperasianTuksDocumentType =
    PerpanjanganPengoperasianTuksDocumentType;
  PerpanjanganPengoperasianTuksStatus = PerpanjanganPengoperasianTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPengoperasianTuksService,
    private tuksService: TuksService,
    private perpanjanganPengoperasianTuksService: PerpanjanganPengoperasianTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengoperasianTuksService.getAsync(id, {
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
        this.documents = getPerpanjanganPengoperasianTuksDocumentConfigurations(
          this.perpanjanganPengoperasianTuksService,
          permit.documents,
          getAllPerpanjanganPengoperasianTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratIjin]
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
