import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PembongkaranInstalasiPerairanDocument } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocument';
import { PembongkaranInstalasiPerairanDocumentType } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocumentType';
import { PembongkaranInstalasiPerairan } from '@app/core/models/gen/pembongkaranInstalasiPerairan';
import { PembongkaranInstalasiPerairanService } from '@app/core/services/sehati/pembongkaranInstalasiPerairan.service';
import {
  getPembongkaranInstalasiPerairanDocumentConfigurations,
  getPembongkaranInstalasiPerairanDocumentDataPendukungTypes,
  getPembongkaranInstalasiPerairanDocumentHasilSurveyTypes,
  getPembongkaranInstalasiPerairanDocumentPersyaratanTypes,
  getPembongkaranInstalasiPerairanDocumentSuratPernyataanTypes,
  getPembongkaranInstalasiPerairanDocumentTeknisTypes,
  getPembongkaranInstalasiPerairanDocumentTypesGeneratedTypes,
} from '@app/modules/layanan/configs/kplp/pembongkaran-instalasi-perairan-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzModalService } from 'ng-zorro-antd/modal';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { Upload } from '@app/core/models/gen/upload';
import { PembongkaranInstalasiPerairanStatus } from '@app/core/models/gen/pembongkaranInstalasiPerairanStatus';

interface IDataDocument {
  documentPersyaratan: PembongkaranInstalasiPerairanDocument[];
  documentSuratPernyataan: PembongkaranInstalasiPerairanDocument[];
  documentHasilSurvey: PembongkaranInstalasiPerairanDocument[];
  documentTeknis: PembongkaranInstalasiPerairanDocument[];
  documentDataPendukung: PembongkaranInstalasiPerairanDocument[];
  generated: PembongkaranInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentPersyaratan: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentSuratPernyataan: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentHasilSurvey: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
  generated: DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentPersyaratan: PembongkaranInstalasiPerairanDocumentType[];
  documentSuratPernyataan: PembongkaranInstalasiPerairanDocumentType[];
  documentHasilSurvey: PembongkaranInstalasiPerairanDocumentType[];
  documentTeknis: PembongkaranInstalasiPerairanDocumentType[];
  documentDataPendukung: PembongkaranInstalasiPerairanDocumentType[];
  generated: PembongkaranInstalasiPerairanDocumentType[];
}
@Component({
  selector: 'app-pembongkaran-instalasi-perairan-view',
  templateUrl: './pembongkaran-instalasi-perairan-view.component.html',
  styleUrls: ['./pembongkaran-instalasi-perairan-view.component.less'],
})
export class PembongkaranInstalasiPerairanViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: PembongkaranInstalasiPerairan;
  documents: Partial<DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>>[] = [];
  layananOss: ILayananOss;

  documentConfigs: IDataDocumentConfig = {
    documentSuratPernyataan: [],
    documentPersyaratan: [],
    documentHasilSurvey: [],
    documentTeknis: [],
    documentDataPendukung: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentPersyaratan: [...getPembongkaranInstalasiPerairanDocumentPersyaratanTypes()],
    documentSuratPernyataan: [...getPembongkaranInstalasiPerairanDocumentSuratPernyataanTypes()],
    documentHasilSurvey: [...getPembongkaranInstalasiPerairanDocumentHasilSurveyTypes()],
    documentTeknis: [...getPembongkaranInstalasiPerairanDocumentTeknisTypes()],
    documentDataPendukung: [...getPembongkaranInstalasiPerairanDocumentDataPendukungTypes()],
    generated: [...getPembongkaranInstalasiPerairanDocumentTypesGeneratedTypes()],
  };

  PembongkaranInstalasiPerairanDocumentType = PembongkaranInstalasiPerairanDocumentType;
  PembongkaranInstalasiPerairanStatus = PembongkaranInstalasiPerairanStatus;

  constructor(
    private notification: NzNotificationService,
    private permitService: PembongkaranInstalasiPerairanService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    let fetchEntity$ = this.permitService.getAsync(id, { queryType: 'full' });

    fetchEntity$.subscribe((entity) => {
      const { documents } = entity;
      documents.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); // DESC sort by createdAt

      const dataDocument = {
        documentSuratPernyataan: [...documents].filter((it) =>
          this.documentConfigTypes.documentSuratPernyataan.includes(it.type),
        ),
        documentPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentPersyaratan.includes(it.type),
        ),
        documentHasilSurvey: [...documents].filter((it) =>
          this.documentConfigTypes.documentHasilSurvey.includes(it.type),
        ),
        documentTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentTeknis.includes(it.type),
        ),
        documentDataPendukung: [...documents].filter((it) =>
          this.documentConfigTypes.documentDataPendukung.includes(it.type),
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
    const generatedDocuments = getPembongkaranInstalasiPerairanDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentSuratPernyataan: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentSuratPernyataan,
        this.documentConfigTypes.documentSuratPernyataan,
      ),
      documentPersyaratan: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentHasilSurvey: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentHasilSurvey,
        this.documentConfigTypes.documentHasilSurvey,
      ),
      documentTeknis: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentDataPendukung: getPembongkaranInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentDataPendukung,
        this.documentConfigTypes.documentDataPendukung,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === PembongkaranInstalasiPerairanDocumentType.SuratIjin &&
          this.detailData.lastStatus !== PembongkaranInstalasiPerairanStatus.Finished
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
