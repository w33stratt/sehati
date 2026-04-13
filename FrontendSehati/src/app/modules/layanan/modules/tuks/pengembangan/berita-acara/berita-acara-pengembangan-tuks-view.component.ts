import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPengembanganTuks } from '@app/core/models/gen/beritaAcaraPengembanganTuks';
import { BeritaAcaraPengembanganTuksDocumentType } from '@app/core/models/gen/beritaAcaraPengembanganTuksDocumentType';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { BeritaAcaraPengembanganTuksService } from '@app/core/services/sehati/beritaAcaraPengembanganTuks.service';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import {
  getAllBeritaAcaraPengembanganTuksDocumentTypes,
  getBeritaAcaraPengembanganTuksDocumentConfigurations,
} from '@app/modules/layanan/configs/tuks/berita-acara-pengembangan-tuks-document.config';
import { getAllTuksDocumentTypesForPengembangan } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-berita-acara-pengembangan-tuks-view',
  templateUrl: './berita-acara-pengembangan-tuks-view.component.html',
  styleUrls: ['./berita-acara-pengembangan-tuks-view.component.less'],
})
export class BeritaAcaraPengembanganTuksViewComponent implements OnInit {
  @Input() beritaAcaraId: number;

  beritaAcara: BeritaAcaraPengembanganTuks;
  documents: Partial<
    DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>
  >[] = [];
  tuksDocumentTypes: TuksDocumentType[] =
    getAllTuksDocumentTypesForPengembangan();

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPengembanganTuksService,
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
        this.documents = getBeritaAcaraPengembanganTuksDocumentConfigurations(
          this.baService,
          beritaAcara.documents,
          getAllBeritaAcaraPengembanganTuksDocumentTypes()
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
