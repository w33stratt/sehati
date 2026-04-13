import { Component, Input, OnChanges, OnInit, SimpleChanges, ViewContainerRef } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTuksCategory } from '@app/core/models/gen/penyesuaianTuksCategory';
import { Tuks } from '@app/core/models/gen/tuks';
import { TuksDocumentType } from '@app/core/models/gen/tuksDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { TuksService } from '@app/core/services/sehati/tuks.service';
import { getAllTuksDocumentTypes, getAllTuksDocumentTypesForPengembangan, getAllTuksDocumentTypesForPengoperasian, getAllTuksDocumentTypesForPenyesuaian, getAllTuksDocumentTypesForPerpanjanganPembangunan, getAllTuksDocumentTypesForPerpanjanganPengembangan, getAllTuksDocumentTypesForPerpanjanganPengoperasian, getTuksDocumentConfigurations } from '@app/modules/layanan/configs/tuks/tuks-document.config';
import { DockInfoConfig, getDockInfoDict } from '@app/modules/shared-layanan/components/dock/dock-info-config';
import { DocumentInfoType, DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-tuks-view',
  templateUrl: './tuks-view.component.html',
  styleUrls: ['./tuks-view.component.less'],
})
export class TuksViewComponent implements OnInit, OnChanges {
  @Input() tuks: Tuks;
  @Input() penyesuaianCategory: PenyesuaianTuksCategory;
  @Input() isSideBar: boolean = false;
  @Input() documentTypes: TuksDocumentType[] = getAllTuksDocumentTypes();
  @Input() isDisplayDocument: boolean = true;

  documents: Partial<DocumentUploadConfiguration<TuksDocumentType>>[] = [];
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();
  DocumentInfoType = DocumentInfoType;

  constructor(
    private notification: NzNotificationService,
    private tuksService: TuksService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.tuks.currentValue) {
      let tuks = changes.tuks.currentValue;
      let penyesuaianCategory = changes.penyesuaianCategory?.currentValue;
      this.updateData(tuks, penyesuaianCategory);
    }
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

  updateData(tuks: Tuks, penyesuaianCategory: PenyesuaianTuksCategory): void {
    switch (tuks.layananType) {
      case LayananType.BaPembangunanTuks:
      case LayananType.PembangunanTuks:
        this.documentTypes = getAllTuksDocumentTypes();
        break;
      case LayananType.BaPengembanganTuks:
      case LayananType.PengembanganTuks:
        this.documentTypes = getAllTuksDocumentTypesForPengembangan();
        break;
      case LayananType.BaPengoperasianTuks:
      case LayananType.PengoperasianTuks:
        this.documentTypes = getAllTuksDocumentTypesForPengoperasian();
        break;
      case LayananType.BaPerpanjanganPembangunanTuks:
      case LayananType.PerpanjanganPembangunanTuks:
        this.documentTypes = getAllTuksDocumentTypesForPerpanjanganPembangunan();
        break;
      case LayananType.BaPerpanjanganPengembanganTuks:
      case LayananType.PerpanjanganPengembanganTuks:
        this.documentTypes = getAllTuksDocumentTypesForPerpanjanganPengembangan();
        break;
      case LayananType.BaPerpanjanganPengoperasianTuks:
      case LayananType.PerpanjanganPengoperasianTuks:
        this.documentTypes = getAllTuksDocumentTypesForPerpanjanganPengoperasian();
        break;
      case LayananType.BaPenyesuaianTuks:
      case LayananType.PenyesuaianTuks:
        this.documentTypes = getAllTuksDocumentTypesForPenyesuaian(penyesuaianCategory);
        break;
    }

    if (tuks.documents && tuks.documents.length > 0)
      this.documents = getTuksDocumentConfigurations(
        this.tuksService,
        tuks.documents,
        this.documentTypes
      );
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

  hasDocumentInfoTypeNumber(type: DocumentInfoType): boolean {
    return (type & DocumentInfoType.Number) > 0;
  }

  hasDocumentInfoTypeDate(type: DocumentInfoType): boolean {
    return (type & DocumentInfoType.Date) > 0;
  }

  hasDocumentInfoTypeIssuer(type: DocumentInfoType): boolean {
    return (type & DocumentInfoType.Issuer) > 0;
  }

  hasDocumentInfoTypeDescription(type: DocumentInfoType): boolean {
    return (type & DocumentInfoType.Description) > 0;
  }

  hasDocumentInfoTypeExpiredDate(type: DocumentInfoType): boolean {
    return (type & DocumentInfoType.ExpiredDate) > 0;
  }
}
