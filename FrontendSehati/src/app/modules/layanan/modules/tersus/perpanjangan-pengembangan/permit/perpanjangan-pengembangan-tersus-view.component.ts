import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPengembanganTersusDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPengembanganTersus } from '@app/core/models/gen/perpanjanganPengembanganTersus';
import { PerpanjanganPengembanganTersusDocumentType } from '@app/core/models/gen/perpanjanganPengembanganTersusDocumentType';
import { PerpanjanganPengembanganTersusStatus } from '@app/core/models/gen/perpanjanganPengembanganTersusStatus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service';
import { PerpanjanganPengembanganTersusService } from '@app/core/services/sehati/perpanjanganPengembanganTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-perpanjangan-pengembangan-tersus-document.config';
import {
  getAllPerpanjanganPengembanganTersusDocumentTypes,
  getPerpanjanganPengembanganTersusDocumentConfigurations,
} from '@app/modules/layanan/configs/tersus/perpanjangan-pengembangan-tersus-document.config';
import { getAllTersusDocumentTypesForPerpanjanganPengembangan } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengembangan-tersus-view',
  templateUrl: './perpanjangan-pengembangan-tersus-view.component.html',
  styleUrls: ['./perpanjangan-pengembangan-tersus-view.component.less'],
})
export class PerpanjanganPengembanganTersusViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PerpanjanganPengembanganTersus;
  documents: Partial<DocumentUploadConfiguration<PerpanjanganPengembanganTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTersusDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.perpanjanganPengembanganTersusService.downloadAsync.bind(this.perpanjanganPengembanganTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPerpanjanganPengembangan();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PerpanjanganPengembanganTersusDocumentType =
    PerpanjanganPengembanganTersusDocumentType;
  PerpanjanganPengembanganTersusStatus = PerpanjanganPengembanganTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPengembanganTersusService,
    private tersusService: TersusService,
    private perpanjanganPengembanganTersusService: PerpanjanganPengembanganTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengembanganTersusService.getAsync(id, {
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
        this.documents =
          getPerpanjanganPengembanganTersusDocumentConfigurations(
            this.perpanjanganPengembanganTersusService,
            permit.documents,
            getAllPerpanjanganPengembanganTersusDocumentTypes()
          );

        this.beritaAcaraDocuments = getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratIjin]
        );

        this.showPreviousPermit &&
          this.fetchPreviousPermitDocument(permit.beritaAcara.fkSourceTersusId);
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
