import { Component, Input, OnChanges, OnInit, SimpleChanges, ViewContainerRef } from '@angular/core';
import { LayananType } from '@app/core/models/gen/layananType';
import { PenyesuaianTersusCategory } from '@app/core/models/gen/penyesuaianTersusCategory';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDocumentType } from '@app/core/models/gen/tersusDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { TersusService } from '@app/core/services/sehati/tersus.service';
import { getAllTersusDocumentTypes, getAllTersusDocumentTypesForPengembangan, getAllTersusDocumentTypesForPengoperasian, getAllTersusDocumentTypesForPenyesuaian, getAllTersusDocumentTypesForPerpanjanganPembangunan, getAllTersusDocumentTypesForPerpanjanganPengembangan, getAllTersusDocumentTypesForPerpanjanganPengoperasian, getTersusDocumentConfigurations } from '@app/modules/layanan/configs/tersus/tersus-document.config';
import { DockInfoConfig, getDockInfoDict } from '@app/modules/shared-layanan/components/dock/dock-info-config';
import { DocumentInfoType, DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-tersus-view',
  templateUrl: './tersus-view.component.html',
  styleUrls: ['./tersus-view.component.less'],
})
export class TersusViewComponent implements OnInit, OnChanges {
  @Input() tersus: Tersus;
  @Input() penyesuaianCategory: PenyesuaianTersusCategory;
  @Input() isSideBar: boolean = false;
  @Input() documentTypes: TersusDocumentType[] = getAllTersusDocumentTypes();
  @Input() isDisplayDocument: boolean = true;

  documents: Partial<DocumentUploadConfiguration<TersusDocumentType>>[] = [];
  dockInfoDict: { [key: string]: DockInfoConfig } = getDockInfoDict();

  DocumentInfoType = DocumentInfoType;

  constructor(
    private notification: NzNotificationService,
    private tersusService: TersusService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.tersus.currentValue) {
      let tersus = changes.tersus.currentValue;
      let penyesuaianCategory = changes.penyesuaianCategory?.currentValue;
      this.updateData(tersus, penyesuaianCategory);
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

  updateData(tersus: Tersus, penyesuaianCategory: PenyesuaianTersusCategory): void {
    switch (tersus.layananType) {
      case LayananType.BaPembangunanTersus:
      case LayananType.PembangunanTersus:
        this.documentTypes = getAllTersusDocumentTypes();
        break;
      case LayananType.BaPengembanganTersus:
      case LayananType.PengembanganTersus:
        this.documentTypes = getAllTersusDocumentTypesForPengembangan();
        break;
      case LayananType.BaPengoperasianTersus:
      case LayananType.PengoperasianTersus:
        this.documentTypes = getAllTersusDocumentTypesForPengoperasian();
        break;
      case LayananType.BaPerpanjanganPembangunanTersus:
      case LayananType.PerpanjanganPembangunanTersus:
        this.documentTypes = getAllTersusDocumentTypesForPerpanjanganPembangunan();
        break;
      case LayananType.BaPerpanjanganPengembanganTersus:
      case LayananType.PerpanjanganPengembanganTersus:
        this.documentTypes = getAllTersusDocumentTypesForPerpanjanganPengembangan();
        break;
      case LayananType.BaPerpanjanganPengoperasianTersus:
      case LayananType.PerpanjanganPengoperasianTersus:
        this.documentTypes = getAllTersusDocumentTypesForPerpanjanganPengoperasian();
        break;
      case LayananType.BaPenyesuaianTersus:
      case LayananType.PenyesuaianTersus:
        this.documentTypes = getAllTersusDocumentTypesForPenyesuaian(penyesuaianCategory);
        break;
    }

    if (tersus.documents && tersus.documents.length > 0)
      this.documents = getTersusDocumentConfigurations(
        this.tersusService,
        tersus.documents,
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
