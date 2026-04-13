import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPengembanganTuksDocumentType } from '@app/core/models/gen/beritaAcaraPengembanganTuksDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PengembanganTuks } from '@app/core/models/gen/pengembanganTuks';
import { PengembanganTuksDocumentType } from '@app/core/models/gen/pengembanganTuksDocumentType';
import { PengembanganTuksStatus } from '@app/core/models/gen/pengembanganTuksStatus';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPengembanganTuks.service';
import { PengembanganTuksService } from '@app/core/services/sehati/pengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPengembanganTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-pengembangan-tuks-document.config';
import {
  getAllPengembanganTuksDocumentTypes,
  getPengembanganTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/pengembangan-tuks-document.config';
import { getAllTuksDocumentTypesForPengembangan } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-pengembangan-tuks-view',
  templateUrl: './pengembangan-tuks-view.component.html',
  styleUrls: ['./pengembangan-tuks-view.component.less'],
})
export class PengembanganTuksViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PengembanganTuks;
  documents: Partial<DocumentUploadConfiguration<PengembanganTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.pengembanganTuksService.downloadAsync.bind(this.pengembanganTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPengembangan();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PengembanganTuksDocumentType = PengembanganTuksDocumentType;
  PengembanganTuksStatus = PengembanganTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPengembanganTuksService,
    private tuksService: TuksService,
    private pengembanganTuksService: PengembanganTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengembanganTuksService.getAsync(id, {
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
        this.documents = getPengembanganTuksDocumentConfigurations(
          this.pengembanganTuksService,
          permit.documents,
          getAllPengembanganTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPengembanganTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPengembanganTuksDocumentType.SuratIjin]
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
