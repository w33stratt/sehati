import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { Upload } from '@app/core/models/gen/upload';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import {
  DockInfoConfig,
  getDockInfoDict,
} from '@app/modules/shared-layanan/components/dock/dock-info-config';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { Rso } from '@app/core/models/gen/rso';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { RsoStatus } from '@app/core/models/gen/rsoStatus';
import { RsoTransaction } from '@app/core/models/gen/rsoTransaction';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { RsoCategories } from '@app/core/models/gen/rsoCategories';
import { getRsoConfigurations } from '@app/modules/layanan/configs/rso/rso.config';

@Component({
  selector: 'app-rso-view',
  templateUrl: './rso-view.component.html',
  styleUrls: ['./rso-view.component.less'],
})
export class RsoViewComponent implements OnInit {
  @Input() permitId: number;

  isLoading: boolean = false;
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();

  permit: Rso;
  documents: Partial<DocumentUploadConfiguration<RsoDocumentType>>[] = [];
  layananOss: ILayananOss;

  commonDocuments: number[] = [
    RsoDocumentType.SuratPermohonan,
    RsoDocumentType.AktaNotaris,
    RsoDocumentType.NIB,
    RsoDocumentType.NPWP,
    RsoDocumentType.BeritaAcaraHasilPresentasiCompanyProfile,
  ];
  PerpanjanganDocuments: number[] = [RsoDocumentType.SKTerakhirPenetapanRSO];

  RsoDocumentType = RsoDocumentType;
  RsoStatus = RsoStatus;

  transactions: RsoTransaction[] = [];

  constructor(
    private notification: NzNotificationService,
    private rsoService: RsoService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  getDocumentByCategory(category: RsoCategories) {
    return [
      ...this.commonDocuments,
      ...(category === RsoCategories.Perpanjangan ? this.PerpanjanganDocuments : []),
    ];
  }

  fetch(id: number): void {
    let fetchEntity$ = this.rsoService.getAsync(id, {
      queryType: 'view',
    });

    this.isLoading = true;
    fetchEntity$.subscribe({
      next: (entity) => {
        this.isLoading = false;
        this.permit = entity;
        this.documents = getRsoConfigurations(
          this.rsoService,
          entity.documents,
          this.getDocumentByCategory(entity.category)
        );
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
