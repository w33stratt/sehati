import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPembangunanTersusDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPembangunanTersus } from '@app/core/models/gen/perpanjanganPembangunanTersus';
import { PerpanjanganPembangunanTersusDocumentType } from '@app/core/models/gen/perpanjanganPembangunanTersusDocumentType';
import { PerpanjanganPembangunanTersusStatus } from '@app/core/models/gen/perpanjanganPembangunanTersusStatus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPembangunanTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTersus.service';
import { PerpanjanganPembangunanTersusService } from '@app/core/services/sehati/perpanjanganPembangunanTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getBeritaAcaraPerpanjanganPembangunanTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-perpanjangan-pembangunan-tersus-document.config';
import {
  getAllPerpanjanganPembangunanTersusDocumentTypes,
  getPerpanjanganPembangunanTersusDocumentConfigurations,
} from '@app/modules/layanan/configs/tersus/perpanjangan-pembangunan-tersus-document.config';
import { getAllTersusDocumentTypesForPerpanjanganPembangunan } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pembangunan-tersus-view',
  templateUrl: './perpanjangan-pembangunan-tersus-view.component.html',
  styleUrls: ['./perpanjangan-pembangunan-tersus-view.component.less'],
})
export class PerpanjanganPembangunanTersusViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PerpanjanganPembangunanTersus;
  documents: Partial<DocumentUploadConfiguration<PerpanjanganPembangunanTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTersusDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.perpanjanganPembangunanTersusService.downloadAsync.bind(this.perpanjanganPembangunanTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPerpanjanganPembangunan();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PerpanjanganPembangunanTersusDocumentType =
    PerpanjanganPembangunanTersusDocumentType;
  PerpanjanganPembangunanTersusStatus = PerpanjanganPembangunanTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPembangunanTersusService,
    private tersusService: TersusService,
    private perpanjanganPembangunanTersusService: PerpanjanganPembangunanTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPembangunanTersusService.getAsync(id, {
      queryType: 'view',
    });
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
        this.documents = getPerpanjanganPembangunanTersusDocumentConfigurations(
          this.perpanjanganPembangunanTersusService,
          permit.documents,
          getAllPerpanjanganPembangunanTersusDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPerpanjanganPembangunanTersusDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratIjin]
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
