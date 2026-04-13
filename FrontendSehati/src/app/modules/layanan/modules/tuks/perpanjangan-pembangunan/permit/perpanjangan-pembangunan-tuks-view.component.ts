import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPembangunanTuksDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPembangunanTuks } from '@app/core/models/gen/perpanjanganPembangunanTuks';
import { PerpanjanganPembangunanTuksDocumentType } from '@app/core/models/gen/perpanjanganPembangunanTuksDocumentType';
import { PerpanjanganPembangunanTuksStatus } from '@app/core/models/gen/perpanjanganPembangunanTuksStatus';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTuks.service';
import { PerpanjanganPembangunanTuksService } from '@app/core/services/sehati/perpanjanganPembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPerpanjanganPembangunanTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pembangunan-tuks-document.config';
import {
  getAllPerpanjanganPembangunanTuksDocumentTypes,
  getPerpanjanganPembangunanTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/perpanjangan-pembangunan-tuks-document.config';
import { getAllTuksDocumentTypesForPerpanjanganPembangunan } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pembangunan-tuks-view',
  templateUrl: './perpanjangan-pembangunan-tuks-view.component.html',
  styleUrls: ['./perpanjangan-pembangunan-tuks-view.component.less'],
})
export class PerpanjanganPembangunanTuksViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PerpanjanganPembangunanTuks;
  documents: Partial<DocumentUploadConfiguration<PerpanjanganPembangunanTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.perpanjanganPembangunanTuksService.downloadAsync.bind(this.perpanjanganPembangunanTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPerpanjanganPembangunan();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PerpanjanganPembangunanTuksDocumentType =
    PerpanjanganPembangunanTuksDocumentType;
  PerpanjanganPembangunanTuksStatus = PerpanjanganPembangunanTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPembangunanTuksService,
    private tuksService: TuksService,
    private perpanjanganPembangunanTuksService: PerpanjanganPembangunanTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPembangunanTuksService.getAsync(id, {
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
        this.documents = getPerpanjanganPembangunanTuksDocumentConfigurations(
          this.perpanjanganPembangunanTuksService,
          permit.documents,
          getAllPerpanjanganPembangunanTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPerpanjanganPembangunanTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratIjin]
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
