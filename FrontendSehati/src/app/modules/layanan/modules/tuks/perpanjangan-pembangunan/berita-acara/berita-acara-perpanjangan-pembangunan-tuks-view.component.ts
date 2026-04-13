import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPembangunanTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuks';
import { BeritaAcaraPerpanjanganPembangunanTuksDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksDocumentType';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { BeritaAcaraPerpanjanganPembangunanTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import {
  getAllBeritaAcaraPerpanjanganPembangunanTuksDocumentTypes,
  getBeritaAcaraPerpanjanganPembangunanTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pembangunan-tuks-document.config';
import { getAllTuksDocumentTypesForPerpanjanganPembangunan } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pembangunan-tuks-view',
  templateUrl:
    './berita-acara-perpanjangan-pembangunan-tuks-view.component.html',
  styleUrls: [
    './berita-acara-perpanjangan-pembangunan-tuks-view.component.less',
  ],
})
export class BeritaAcaraPerpanjanganPembangunanTuksViewComponent
  implements OnInit
{
  @Input() beritaAcaraId: number;

  beritaAcara: BeritaAcaraPerpanjanganPembangunanTuks;
  documents: Partial<
    DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTuksDocumentType>
  >[] = [];
  tuksDocumentTypes: TuksDocumentType[] =
    getAllTuksDocumentTypesForPerpanjanganPembangunan();

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPembangunanTuksService,
    private tuksService: TuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) {}

  ngOnInit(): void {
    this.beritaAcaraId && this.fetch(this.beritaAcaraId);
  }

  fetch(id: number): void {
    let fetchBa$ = this.baService.getAsync(id, { queryType: 'view' });
    let fetchTuks$ = (tuksId: number) =>
      this.tuksService.getAsync(tuksId, { queryType: 'full' });

    fetchBa$
      .pipe(
        mergeMap((ba) => {
          return forkJoin([fetchTuks$(ba.fkTuksId)]).pipe(
            map(([tuks]) => {
              return {
                ba: ba,
                tuks: tuks,
              };
            })
          );
        })
      )
      .subscribe(({ ba, tuks }) => {
        let beritaAcara = ba;
        beritaAcara.tuks = tuks;

        this.beritaAcara = beritaAcara;
        this.documents =
          getBeritaAcaraPerpanjanganPembangunanTuksDocumentConfigurations(
            this.baService,
            beritaAcara.documents,
            getAllBeritaAcaraPerpanjanganPembangunanTuksDocumentTypes()
          );
      });
  }

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.documents[0].downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload): void {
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
    instance.download$ = this.documents[0].downloadFn(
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
