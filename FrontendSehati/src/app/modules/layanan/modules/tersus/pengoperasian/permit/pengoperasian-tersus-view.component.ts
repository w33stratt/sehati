import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPengoperasianTersusDocumentType } from '@app/core/models/gen/beritaAcaraPengoperasianTersusDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PengoperasianTersus } from '@app/core/models/gen/pengoperasianTersus';
import { PengoperasianTersusDocumentType } from '@app/core/models/gen/pengoperasianTersusDocumentType';
import { PengoperasianTersusStatus } from '@app/core/models/gen/pengoperasianTersusStatus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPengoperasianTersusService } from '@app/core/services/sehati/beritaAcaraPengoperasianTersus.service';
import { PengoperasianTersusService } from '@app/core/services/sehati/pengoperasianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getBeritaAcaraPengoperasianTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-pengoperasian-tersus-document.config';
import { getAllPengoperasianTersusDocumentTypes, getPengoperasianTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/pengoperasian-tersus-document.config';
import { getAllTersusDocumentTypesForPengoperasian } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-pengoperasian-tersus-view',
  templateUrl: './pengoperasian-tersus-view.component.html',
  styleUrls: ['./pengoperasian-tersus-view.component.less'],
})
export class PengoperasianTersusViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PengoperasianTersus;
  documents: Partial<DocumentUploadConfiguration<PengoperasianTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPengoperasianTersusDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.pengoperasianTersusService.downloadAsync.bind(this.pengoperasianTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  tersusDocumentTypes: TersusDocumentType[] = getAllTersusDocumentTypesForPengoperasian();
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PengoperasianTersusDocumentType = PengoperasianTersusDocumentType;
  PengoperasianTersusStatus = PengoperasianTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPengoperasianTersusService,
    private tersusService: TersusService,
    private pengoperasianTersusService: PengoperasianTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pengoperasianTersusService.getAsync(id, {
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

        this.documents = getPengoperasianTersusDocumentConfigurations(
          this.pengoperasianTersusService,
          permit.documents,
          getAllPengoperasianTersusDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPengoperasianTersusDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPengoperasianTersusDocumentType.SuratIjin]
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
