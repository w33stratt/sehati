import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPerpanjanganPengembanganTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuks';
import { BeritaAcaraPerpanjanganPengembanganTuksDocumentType } from '@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksDocumentType';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { BeritaAcaraPerpanjanganPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getAllBeritaAcaraPerpanjanganPengembanganTuksDocumentTypes, getBeritaAcaraPerpanjanganPengembanganTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/berita-acara-perpanjangan-pengembangan-tuks-document.config';
import { getAllTuksDocumentTypesForPerpanjanganPengembangan } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tuks-view',
  templateUrl: './berita-acara-perpanjangan-pengembangan-tuks-view.component.html',
  styleUrls: ['./berita-acara-perpanjangan-pengembangan-tuks-view.component.less'],
})
export class BeritaAcaraPerpanjanganPengembanganTuksViewComponent implements OnInit {
  @Input() beritaAcaraId: number;

  beritaAcara: BeritaAcaraPerpanjanganPengembanganTuks;
  documents: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTuksDocumentType>>[] = [];
  tuksDocumentTypes: TuksDocumentType[] = getAllTuksDocumentTypesForPerpanjanganPengembangan();

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPerpanjanganPengembanganTuksService,
    private tuksService: TuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.beritaAcaraId && this.fetch(this.beritaAcaraId);
  }

  fetch(id: number): void {
    let fetchBa$ = this.baService.getAsync(id, { queryType: 'view' })
    let fetchTuks$ = (tuksId: number) => this.tuksService.getAsync(tuksId, { queryType: 'full' });

    fetchBa$
      .pipe(mergeMap((ba) => {
        return forkJoin([
          fetchTuks$(ba.fkTuksId)
        ]).pipe(
          map(([tuks]) => {
            return {
              ba: ba,
              tuks: tuks
            }
          })
        );
      }))
      .subscribe(({ ba, tuks }) => {
        let beritaAcara = ba;
        beritaAcara.tuks = tuks;

        this.beritaAcara = beritaAcara;
        this.documents = getBeritaAcaraPerpanjanganPengembanganTuksDocumentConfigurations(
          this.baService,
          beritaAcara.documents,
          getAllBeritaAcaraPerpanjanganPengembanganTuksDocumentTypes(),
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
    instance.download$ = this.documents[0].downloadFn(upload.url.split('/')[0], upload.url.split('/')[1], null);
  }
}
