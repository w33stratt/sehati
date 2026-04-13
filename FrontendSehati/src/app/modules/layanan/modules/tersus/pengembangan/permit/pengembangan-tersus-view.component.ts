import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPengembanganTersusDocumentType } from '@app/core/models/gen/beritaAcaraPengembanganTersusDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PengembanganTersus } from '@app/core/models/gen/pengembanganTersus';
import { PengembanganTersusDocumentType } from '@app/core/models/gen/pengembanganTersusDocumentType';
import { PengembanganTersusStatus } from '@app/core/models/gen/pengembanganTersusStatus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPengembanganTersusService } from '@app/core/services/sehati/beritaAcaraPengembanganTersus.service';
import { PengembanganTersusService } from '@app/core/services/sehati/pengembanganTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getBeritaAcaraPengembanganTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-pengembangan-tersus-document.config';
import {
  getAllPengembanganTersusDocumentTypes,
  getPengembanganTersusDocumentConfigurations,
} from '@app/modules/layanan/configs/tersus/pengembangan-tersus-document.config';
import { getAllTersusDocumentTypesForPengembangan } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-pengembangan-tersus-view',
  templateUrl: './pengembangan-tersus-view.component.html',
  styleUrls: ['./pengembangan-tersus-view.component.less'],
})
export class PengembanganTersusViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PengembanganTersus;
  documents: Partial<DocumentUploadConfiguration<PengembanganTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPengembanganTersusDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.pengembanganTersusService.downloadAsync.bind(this.pengembanganTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);

  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPengembangan();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PengembanganTersusDocumentType = PengembanganTersusDocumentType;
  PengembanganTersusStatus = PengembanganTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private tersusService: TersusService,
    private baService: BeritaAcaraPengembanganTersusService,
    private pengembanganTersusService: PengembanganTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengembanganTersusService.getAsync(id, {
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
        this.documents = getPengembanganTersusDocumentConfigurations(
          this.pengembanganTersusService,
          permit.documents,
          getAllPengembanganTersusDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPengembanganTersusDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPengembanganTersusDocumentType.SuratIjin]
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
