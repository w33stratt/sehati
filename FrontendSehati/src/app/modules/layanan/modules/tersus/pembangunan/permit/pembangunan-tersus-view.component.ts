import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPembangunanTersusDocumentType } from '@app/core/models/gen/beritaAcaraPembangunanTersusDocumentType';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PembangunanTersusDocumentType } from '@app/core/models/gen/pembangunanTersusDocumentType';
import { PembangunanTersusStatus } from '@app/core/models/gen/pembangunanTersusStatus';
import { Upload } from '@app/core/models/gen/upload';
import { Query } from '@app/core/models/query';
import { BeritaAcaraPembangunanTersusService } from '@app/core/services/sehati/beritaAcaraPembangunanTersus.service';
import { PembangunanTersusService } from '@app/core/services/sehati/pembangunanTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getAllBeritaAcaraPembangunanTersusDocumentTypes, getBeritaAcaraPembangunanTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-pembangunan-tersus-document.config';
import { getAllPembangunanTersusDocumentTypes, getPembangunanTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/pembangunan-tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap, Observable, of } from 'rxjs';

@Component({
  selector: 'app-pembangunan-tersus-view',
  templateUrl: './pembangunan-tersus-view.component.html',
  styleUrls: ['./pembangunan-tersus-view.component.less'],
})
export class PembangunanTersusViewComponent implements OnInit {
  @Input() permitId: number;

  permit: PembangunanTersus;
  
  documents: Partial<DocumentUploadConfiguration<PembangunanTersusDocumentType>>[] = [];
  beritaAcaraDocuments: Partial<DocumentUploadConfiguration<BeritaAcaraPembangunanTersusDocumentType>>[] = [];  
  downloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.pembangunanTersusService.downloadAsync.bind(this.pembangunanTersusService);
  baDownloadFn: (folder: string, file: string, query?: Query) => Observable<any> = this.baService.downloadAsync.bind(this.baService);

  BeritaAcaraPembangunanTersusDocumentType = BeritaAcaraPembangunanTersusDocumentType;
  PembangunanTersusDocumentType = PembangunanTersusDocumentType;
  PembangunanTersusStatus = PembangunanTersusStatus;

  constructor(
    private notification: NzNotificationService,
    private tersusService: TersusService,
    private baService: BeritaAcaraPembangunanTersusService,
    private pembangunanTersusService: PembangunanTersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) {}

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pembangunanTersusService.getAsync(id, {
      queryType: 'view',
    });

    let fetchTersus$ = (tersusId: number) =>
      tersusId
        ? this.tersusService.getAsync(tersusId, { queryType: 'full' })
        : of(null);

    fetchEntity$
      .pipe(
        mergeMap((entity) => {
          return forkJoin([fetchTersus$(entity.fkTersusId)]).pipe(
            map(([tersus]) => {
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

        this.documents = getPembangunanTersusDocumentConfigurations(
          this.pembangunanTersusService,
          permit.documents,
          getAllPembangunanTersusDocumentTypes()
        );

        this.beritaAcaraDocuments = getBeritaAcaraPembangunanTersusDocumentConfigurations(
          this.baService,
          permit.beritaAcara.documents,
          [BeritaAcaraPembangunanTersusDocumentType.SuratIjin]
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
