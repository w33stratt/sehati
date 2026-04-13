import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { PemanfaatanGarisPantaiCategories } from '@app/core/models/gen/pemanfaatanGarisPantaiCategories';
import { PemanfaatanGarisPantaiDocumentType } from '@app/core/models/gen/pemanfaatanGarisPantaiDocumentType';
import { PemanfaatanGarisPantaiStatus } from '@app/core/models/gen/pemanfaatanGarisPantaiStatus';
import { PemanfaatanGarisPantaiTransaction } from '@app/core/models/gen/pemanfaatanGarisPantaiTransaction';
import { Upload } from '@app/core/models/gen/upload';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { getPemanfaatanGarisPantaiConfigurations } from '@app/modules/layanan/configs/pemanfaatan-garis-pantai/pemanfaatan-garis-pantai.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { forkJoin, map, mergeMap, of } from 'rxjs';
import { PemanfaatanGarisPantaiStatusTranslatePipe } from '../../pipes/pemanfaatan-garis-pantai-status-translate.pipe';
import { PemanfaatanGarisPantaiStatusColorPipe } from '../../pipes/pemanfaatan-garis-pantai-status-color.pipe';
import { DockInfoConfig, getDockInfoDict } from '@app/modules/shared-layanan/components/dock/dock-info-config';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-view',
  templateUrl: './pemanfaatan-garis-pantai-view.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-view.component.less'],
})
export class PemanfaatanGarisPantaiViewComponent implements OnInit {
  @Input() permitId: number;

  isLoading: boolean = false;
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();

  permit: PemanfaatanGarisPantai;
  documents: Partial<
    DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  >[] = [];
  documentsInfos: Partial<
    DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  >[] = [];
  commonDocuments: number[] = [
    PemanfaatanGarisPantaiDocumentType.SuratPermohonanPenyelenggaraPelabuhan,
    PemanfaatanGarisPantaiDocumentType.DataAdministrasiBadanUsaha,
    PemanfaatanGarisPantaiDocumentType.AktaPendirianPerusahaan,
    PemanfaatanGarisPantaiDocumentType.GambarTataLetakFasilitas,
    PemanfaatanGarisPantaiDocumentType.DokumenLingkunganHidup,
    PemanfaatanGarisPantaiDocumentType.RekomendasiKeselamatanPelayaran,
  ];
  documentsWithInfos: number[] = [
    PemanfaatanGarisPantaiDocumentType.IzinUsahaPokok,
  ];
  tpkDocuments: number[] = [PemanfaatanGarisPantaiDocumentType.PenetapanTPK];
  nonTpkDocuments: number[] = [
    PemanfaatanGarisPantaiDocumentType.DokumenProyekMemanfaatkanGarisPantai,
    PemanfaatanGarisPantaiDocumentType.IzinPersetujuanBangunanGedung,
  ];
  layananOss: ILayananOss;

  PemanfaatanGarisPantaiDocumentType = PemanfaatanGarisPantaiDocumentType;
  PemanfaatanGarisPantaiStatus = PemanfaatanGarisPantaiStatus;

  transactions: PemanfaatanGarisPantaiTransaction[] = [];
  pipeTranslators =
    PemanfaatanGarisPantaiStatusTranslatePipe.prototype.transform;
  pipeColors = PemanfaatanGarisPantaiStatusColorPipe.prototype.transform;

  constructor(
    private notification: NzNotificationService,
    private pemanfaatanGarisPantaiService: PemanfaatanGarisPantaiService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  getDocumentByCategory(category: PemanfaatanGarisPantaiCategories) {
    return [
      ...this.commonDocuments,
      ...(category === PemanfaatanGarisPantaiCategories.Tpk
        ? this.tpkDocuments
        : this.nonTpkDocuments),
    ];
  }

  fetch(id: number): void {
    let fetchEntity$ = this.pemanfaatanGarisPantaiService.getAsync(id, {
      queryType: 'view',
    });

    let fetchTransaction$ =
      this.pemanfaatanGarisPantaiService.transactionsAsync(id);

    this.isLoading = true;
    forkJoin([fetchEntity$, fetchTransaction$]).subscribe({
      next: ([entity, transactions]) => {
        this.isLoading = false;
        this.permit = entity;
        this.documents = getPemanfaatanGarisPantaiConfigurations(
          this.pemanfaatanGarisPantaiService,
          entity.documents,
          this.getDocumentByCategory(entity.category)
        );
        this.documentsInfos = getPemanfaatanGarisPantaiConfigurations(
          this.pemanfaatanGarisPantaiService,
          entity.documents,
          this.documentsWithInfos
        );

        this.transactions = transactions;
      },
      error: (error) => {
        this.isLoading = false;
        this.notification.error(
          null,
          error.error?.detail || 'Gagal mengambil data.'
        );
      },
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
