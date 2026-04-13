import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { BeritaAcaraPenyesuaianTersus } from '@app/core/models/gen/beritaAcaraPenyesuaianTersus';
import { BeritaAcaraPenyesuaianTersusDocumentType } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { BeritaAcaraPenyesuaianTersusService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getAllBeritaAcaraPenyesuaianTersusDocumentTypes, getBeritaAcaraPenyesuaianTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/berita-acara-penyesuaian-tersus-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap } from 'rxjs';

@Component({
  selector: 'app-berita-acara-penyesuaian-tersus-view',
  templateUrl: './berita-acara-penyesuaian-tersus-view.component.html',
  styleUrls: ['./berita-acara-penyesuaian-tersus-view.component.less'],
})
export class BeritaAcaraPenyesuaianTersusViewComponent implements OnInit {
  @Input() beritaAcaraId: number;

  beritaAcara: BeritaAcaraPenyesuaianTersus;
  documents: Partial<
    DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>
  >[] = [];

  constructor(
    private notification: NzNotificationService,
    private baService: BeritaAcaraPenyesuaianTersusService,
    private tersusService: TersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.beritaAcaraId && this.fetch(this.beritaAcaraId);
  }

  fetch(id: number): void {
    let fetchBa$ = this.baService.getAsync(id, { queryType: 'view' });
    let fetchTersus$ = (tersusId: number) =>
      this.tersusService.getAsync(tersusId, { queryType: 'full' });

    fetchBa$
      .pipe(
        mergeMap((ba) => {
          return forkJoin([fetchTersus$(ba.fkTersusId)]).pipe(
            map(([tersus]) => {
              return {
                ba: ba,
                tersus: tersus,
              };
            })
          );
        })
      )
      .subscribe(({ ba, tersus }) => {
        let beritaAcara = ba;
        beritaAcara.tersus = tersus;

        this.beritaAcara = beritaAcara;
        this.documents = getBeritaAcaraPenyesuaianTersusDocumentConfigurations(
          this.baService,
          beritaAcara.documents,
          getAllBeritaAcaraPenyesuaianTersusDocumentTypes(ba.category)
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
