import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPengoperasianTersusDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPengoperasianTersus } from '@app/core/models/gen/perpanjanganPengoperasianTersus';
import { PerpanjanganPengoperasianTersusDocumentType } from '@app/core/models/gen/perpanjanganPengoperasianTersusDocumentType';
import { PerpanjanganPengoperasianTersusStatus } from '@app/core/models/gen/perpanjanganPengoperasianTersusStatus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTersus.service';
import { PerpanjanganPengoperasianTersusService } from '@app/core/services/sehati/perpanjanganPengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getBeritaAcaraPerpanjanganPengoperasianTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-perpanjangan-pengoperasian-tersus-document.config';
import {
  getAllPerpanjanganPengoperasianTersusDocumentTypes,
  getPerpanjanganPengoperasianTersusDocumentConfigurations,
} from '@app/modules/layanan/configs/tersus/perpanjangan-pengoperasian-tersus-document.config';
import { getAllTersusDocumentTypesForPerpanjanganPengoperasian } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengoperasian-tersus-view',
  templateUrl: './perpanjangan-pengoperasian-tersus-view.component.html',
  styleUrls: ['./perpanjangan-pengoperasian-tersus-view.component.less'],
})
export class PerpanjanganPengoperasianTersusViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PerpanjanganPengoperasianTersus;
  documents: Partial<DocumentUploadConfiguration<PerpanjanganPengoperasianTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTersusDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.perpanjanganPengoperasianTersusService.downloadAsync.bind(this.perpanjanganPengoperasianTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPerpanjanganPengoperasian();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PerpanjanganPengoperasianTersusDocumentType =
    PerpanjanganPengoperasianTersusDocumentType;
  PerpanjanganPengoperasianTersusStatus = PerpanjanganPengoperasianTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPengoperasianTersusService,
    private tersusService: TersusService,
    private perpanjanganPengoperasianTersusService: PerpanjanganPengoperasianTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengoperasianTersusService.getAsync(
      id,
      { queryType: 'view' }
    );
    let fetchTersus$ = (tersusId: number) =>
      tersusId
        ? this.tersusService.getAsync(tersusId, { queryType: 'full' })
        : of(null);

    fetchEntity$
      .pipe(
        switchMap((entity) => {
          return fetchTersus$(entity.fkTersusId).pipe(
            map((tersus) => {
              return {
                entity: entity,
                tersus: tersus,
              };
            })
          );
        })
      )
      .subscribe(({ entity, tersus }) => {
        let permit = entity;
        permit.tersus = tersus;

        this.permit = permit;
        this.documents =
          getPerpanjanganPengoperasianTersusDocumentConfigurations(
            this.perpanjanganPengoperasianTersusService,
            permit.documents,
            getAllPerpanjanganPengoperasianTersusDocumentTypes()
          );

        this.beritaAcaraDocuments =
          getBeritaAcaraPerpanjanganPengoperasianTersusDocumentConfigurations(
            this.baService,
            permit.beritaAcara.documents,
            [BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratIjin]
          );

        this.showPreviousPermit && this.fetchPreviousPermitDocument(permit.beritaAcara.fkSourceTersusId);
      });
  }

  fetchPreviousPermitDocument(id: number) {
    this.tersusService.getPermitDocumentAsync(id).subscribe((document) => {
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
