import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPengembanganTuksDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PerpanjanganPengembanganTuks } from '@app/core/models/gen/perpanjanganPengembanganTuks';
import { PerpanjanganPengembanganTuksDocumentType } from '@app/core/models/gen/perpanjanganPengembanganTuksDocumentType';
import { PerpanjanganPengembanganTuksStatus } from '@app/core/models/gen/perpanjanganPengembanganTuksStatus';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPerpanjanganPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTuks.service';
import { PerpanjanganPengembanganTuksService } from '@app/core/services/sehati/perpanjanganPengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPerpanjanganPengembanganTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pengembangan-tuks-document.config';
import {
  getAllPerpanjanganPengembanganTuksDocumentTypes,
  getPerpanjanganPengembanganTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/perpanjangan-pengembangan-tuks-document.config';
import { getAllTuksDocumentTypesForPerpanjanganPengembangan } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-perpanjangan-pengembangan-tuks-view',
  templateUrl: './perpanjangan-pengembangan-tuks-view.component.html',
  styleUrls: ['./perpanjangan-pengembangan-tuks-view.component.less'],
})
export class PerpanjanganPengembanganTuksViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PerpanjanganPengembanganTuks;
  documents: Partial<DocumentUploadConfiguration<PerpanjanganPengembanganTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.perpanjanganPengembanganTuksService.downloadAsync.bind(this.perpanjanganPengembanganTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPerpanjanganPengembangan();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PerpanjanganPengembanganTuksDocumentType =
    PerpanjanganPengembanganTuksDocumentType;
  PerpanjanganPengembanganTuksStatus = PerpanjanganPengembanganTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPengembanganTuksService,
    private tuksService: TuksService,
    private perpanjanganPengembanganTuksService: PerpanjanganPengembanganTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.perpanjanganPengembanganTuksService.getAsync(id, {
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
        this.documents = getPerpanjanganPengembanganTuksDocumentConfigurations(
          this.perpanjanganPengembanganTuksService,
          permit.documents,
          getAllPerpanjanganPengembanganTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPerpanjanganPengembanganTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratIjin]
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
