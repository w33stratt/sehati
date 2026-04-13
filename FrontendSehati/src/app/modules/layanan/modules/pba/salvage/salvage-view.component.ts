import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageDocument } from '@app/core/models/gen/salvageDocument';
import { SalvageDocumentType } from '@app/core/models/gen/salvageDocumentType';
import { SalvageStatus } from '@app/core/models/gen/salvageStatus';
import { Upload } from '@app/core/models/gen/upload';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import {
  getAllSalvageDocumentTypes,
  getSalvageDocumentConfigurations,
  getSalvageDokumenKapalKerjaTypes,
  getSalvageDokumenPersyaratanTypes,
  getSalvageDokumenRencanaKerjaTypes,
  getSalvageGeneratedTypes,
} from '@app/modules/layanan/configs/kplp/salvage-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentKapalKerja: SalvageDocument[];
  documentPersyaratan: SalvageDocument[];
  documentRencanaKerja: SalvageDocument[];
  generated: SalvageDocument[];
}

interface IDataDocumentConfig {
  documentKapalKerja: DocumentUploadConfiguration<SalvageDocumentType>[];
  documentPersyaratan: DocumentUploadConfiguration<SalvageDocumentType>[];
  documentRencanaKerja: DocumentUploadConfiguration<SalvageDocumentType>[];
  generated: DocumentUploadConfiguration<SalvageDocumentType>[];
}

interface IDataDocumentType {
  documentKapalKerja: SalvageDocumentType[];
  documentPersyaratan: SalvageDocumentType[];
  documentRencanaKerja: SalvageDocumentType[];
  generated: SalvageDocumentType[];
}
@Component({
  selector: 'app-salvage-view',
  templateUrl: './salvage-view.component.html',
  styleUrls: ['./salvage-view.component.less'],
})
export class SalvageViewComponent implements OnInit {
  @Input() salvageId: number;

  detailData: Salvage;
  documents: Partial<DocumentUploadConfiguration<SalvageDocumentType>>[] = [];
  layananOss: ILayananOss;

  documentConfigs: IDataDocumentConfig = {
    documentKapalKerja: [],
    documentPersyaratan: [],
    documentRencanaKerja: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentKapalKerja: [...getSalvageDokumenKapalKerjaTypes()],
    documentPersyaratan: [...getSalvageDokumenPersyaratanTypes()],
    documentRencanaKerja: [...getSalvageDokumenRencanaKerjaTypes()],
    generated: [...getSalvageGeneratedTypes()],
  };

  SalvageDocumentType = SalvageDocumentType;
  SalvageStatus = SalvageStatus;

  constructor(
    private notification: NzNotificationService,
    private salvageService: SalvageService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    this.salvageId && this.fetch(this.salvageId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.salvageService.getAsync(id, { queryType: 'full' });

    fetchEntity$.subscribe((entity) => {
      const { documents } = entity;
      documents.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); // DESC sort by createdAt

      const dataDocument = {
        documentKapalKerja: [...documents].filter((it) =>
          this.documentConfigTypes.documentKapalKerja.includes(it.type),
        ),
        documentPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentPersyaratan.includes(it.type),
        ),
        documentRencanaKerja: [...documents].filter((it) =>
          this.documentConfigTypes.documentRencanaKerja.includes(it.type),
        ),
        generated: [...documents].filter((it) =>
          this.documentConfigTypes.generated.includes(it.type),
        ),
      };

      this.detailData = entity;
      this.setupdocumentConfigs(dataDocument);
    });
  }

  setupdocumentConfigs(documentData: IDataDocument): void {
    const generatedDocuments = getSalvageDocumentConfigurations(
      this.salvageService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentKapalKerja: getSalvageDocumentConfigurations(
        this.salvageService,
        documentData.documentKapalKerja,
        this.documentConfigTypes.documentKapalKerja,
      ),
      documentPersyaratan: getSalvageDocumentConfigurations(
        this.salvageService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentRencanaKerja: getSalvageDocumentConfigurations(
        this.salvageService,
        documentData.documentRencanaKerja,
        this.documentConfigTypes.documentRencanaKerja,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === SalvageDocumentType.SuratIjin &&
          this.detailData.lastStatus !== SalvageStatus.Finished
        ) {
          return {
            ...it,
            data: null,
          };
        }

        return it;
      }),
    };
  }

  // downloadFile(config: Partial<DocumentUploadConfiguration<SalvageDocumentType>>): void {
  //   const upload = config.data?.upload

  //   if (upload) {
  //     const urlParts = upload.url.split('/');

  //     config.downloadFn(urlParts[0], urlParts[1], null).subscribe({
  //       next: (res) => {
  //         saveAs(res, upload.name);
  //       },
  //       error: (error) => {
  //         let message = error.error?.detail || 'Unduh gagal.';
  //         this.notification.error(null, message);
  //       },
  //     });
  //   }
  // }

  downloadFile(upload: Upload, key: keyof IDataDocumentConfig): void {
    let urlParts = upload.url.split('/');
    this.documentConfigs[key][0].downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload, key: keyof IDataDocumentConfig): void {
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
    instance.download$ = this.documentConfigs[key][0].downloadFn(
      upload.url.split('/')[0],
      upload.url.split('/')[1],
      null,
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
