import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPenyesuaianTersusDocumentType } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PenyesuaianTersus } from '@app/core/models/gen/penyesuaianTersus';
import { PenyesuaianTersusDocumentType } from '@app/core/models/gen/penyesuaianTersusDocumentType';
import { PenyesuaianTersusStatus } from '@app/core/models/gen/penyesuaianTersusStatus';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPenyesuaianTersusService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service';
import { PenyesuaianTersusService } from '@app/core/services/sehati/penyesuaianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getBeritaAcaraPenyesuaianTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-penyesuaian-tersus-document.config';
import { getAllPenyesuaianTersusDocumentTypes, getPenyesuaianTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/penyesuaian-tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-penyesuaian-tersus-view',
  templateUrl: './penyesuaian-tersus-view.component.html',
  styleUrls: ['./penyesuaian-tersus-view.component.less'],
})
export class PenyesuaianTersusViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PenyesuaianTersus;
  documents: Partial<DocumentUploadConfiguration<PenyesuaianTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.penyesuaianTersusService.downloadAsync.bind(this.penyesuaianTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PenyesuaianTersusDocumentType = PenyesuaianTersusDocumentType;
  PenyesuaianTersusStatus = PenyesuaianTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPenyesuaianTersusService,
    private tersusService: TersusService,
    private penyesuaianTersusService: PenyesuaianTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.penyesuaianTersusService.getAsync(id, {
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
        this.documents = getPenyesuaianTersusDocumentConfigurations(
          this.penyesuaianTersusService,
          permit.documents,
          getAllPenyesuaianTersusDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPenyesuaianTersusDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPenyesuaianTersusDocumentType.SuratIjin]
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
