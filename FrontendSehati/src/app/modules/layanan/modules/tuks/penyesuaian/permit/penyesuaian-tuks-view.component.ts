import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPenyesuaianTuksDocumentType } from '@app/core/models/gen/beritaAcaraPenyesuaianTuksDocumentType';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PenyesuaianTuks } from '@app/core/models/gen/penyesuaianTuks';
import { PenyesuaianTuksDocumentType } from '@app/core/models/gen/penyesuaianTuksDocumentType';
import { PenyesuaianTuksStatus } from '@app/core/models/gen/penyesuaianTuksStatus';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPenyesuaianTuksService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTuks.service';
import { PenyesuaianTuksService } from '@app/core/services/sehati/penyesuaianTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPenyesuaianTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-penyesuaian-tuks-document.config';
import { getAllPenyesuaianTuksDocumentTypes, getPenyesuaianTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/penyesuaian-tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-penyesuaian-tuks-view',
  templateUrl: './penyesuaian-tuks-view.component.html',
  styleUrls: ['./penyesuaian-tuks-view.component.less'],
})
export class PenyesuaianTuksViewComponent implements OnInit {
  @Input() permitId: number;
  @Input() showPreviousPermit: boolean = false;

  permit: PenyesuaianTuks;
  documents: Partial<DocumentUploadConfiguration<PenyesuaianTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPenyesuaianTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.penyesuaianTuksService.downloadAsync.bind(this.penyesuaianTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  previousPermitDocument: ILayananDocument;
  layananOss: ILayananOss;

  PenyesuaianTuksDocumentType = PenyesuaianTuksDocumentType;
  PenyesuaianTuksStatus = PenyesuaianTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPenyesuaianTuksService,
    private tuksService: TuksService,
    private penyesuaianTuksService: PenyesuaianTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.penyesuaianTuksService.getAsync(id, {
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
        this.documents = getPenyesuaianTuksDocumentConfigurations(
          this.penyesuaianTuksService,
          permit.documents,
          getAllPenyesuaianTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPenyesuaianTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPenyesuaianTuksDocumentType.SuratIjin]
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
