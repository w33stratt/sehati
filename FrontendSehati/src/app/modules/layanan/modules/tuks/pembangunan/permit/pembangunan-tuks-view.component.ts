import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPembangunanTuksDocumentType } from '@app/core/models/gen/beritaAcaraPembangunanTuksDocumentType';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PembangunanTuks } from '@app/core/models/gen/pembangunanTuks';
import { PembangunanTuksDocumentType } from '@app/core/models/gen/pembangunanTuksDocumentType';
import { PembangunanTuksStatus } from '@app/core/models/gen/pembangunanTuksStatus';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPembangunanTuks.service';
import { PembangunanTuksService } from '@app/core/services/sehati/pembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getBeritaAcaraPembangunanTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-pembangunan-tuks-document.config';
import {
  getAllPembangunanTuksDocumentTypes,
  getPembangunanTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/pembangunan-tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap, Observable, of } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tuks-view',
  templateUrl: './pembangunan-tuks-view.component.html',
  styleUrls: ['./pembangunan-tuks-view.component.less'],
})
export class PembangunanTuksViewComponent implements OnInit {
  @Input() permitId: number;

  permit: PembangunanTuks;
  documents: Partial<DocumentUploadConfiguration<PembangunanTuksDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>>[] = [];
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.pembangunanTuksService.downloadAsync.bind(this.pembangunanTuksService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);
  layananOss: ILayananOss;

  PembangunanTuksDocumentType = PembangunanTuksDocumentType;
  PembangunanTuksStatus = PembangunanTuksStatus;

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPembangunanTuksService,
    private tuksService: TuksService,
    private pembangunanTuksService: PembangunanTuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pembangunanTuksService.getAsync(id, {
      queryType: 'view',
    });

    let fetchTuks$ = (tuksId: number) =>
      tuksId
        ? this.tuksService.getAsync(tuksId, { queryType: 'full' })
        : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTuks$(entity.fkTuksId)]).pipe(
            map(([tuks]) => {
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
        this.documents = getPembangunanTuksDocumentConfigurations(
          this.pembangunanTuksService,
          permit.documents,
          getAllPembangunanTuksDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPembangunanTuksDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPembangunanTuksDocumentType.SuratIjin]
        );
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
