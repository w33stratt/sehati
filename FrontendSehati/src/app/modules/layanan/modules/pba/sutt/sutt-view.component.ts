import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { Sutt } from '@app/core/models/gen/sutt';
import { SuttDocument } from '@app/core/models/gen/suttDocument';
import { SuttDocumentType } from '@app/core/models/gen/suttDocumentType';
import { SuttStatus } from '@app/core/models/gen/suttStatus';
import { Upload } from '@app/core/models/gen/upload';
import { SuttService } from '@app/core/services/sehati/sutt.service';
import {
  getSuttDocumentConfigurations,
  getSuttDocumentPersyaratanTypes,
  getSuttDocumentSuratPernyataanTypes,
  getSuttDocumentHasilSurveyTypes,
  getSuttDocumentTeknisTypes,
  getSuttDocumentDataPendukungTypes,
  getSuttGeneratedTypes,
} from '@app/modules/layanan/configs/kplp/sutt-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentPersyaratan: SuttDocument[];
  documentSuratPernyataan: SuttDocument[];
  documentHasilSurvey: SuttDocument[];
  documentTeknis: SuttDocument[];
  documentDataPendukung: SuttDocument[];
  generated: SuttDocument[];
}

interface IDataDocumentConfig {
  documentPersyaratan: DocumentUploadConfiguration<SuttDocumentType>[];
  documentSuratPernyataan: DocumentUploadConfiguration<SuttDocumentType>[];
  documentHasilSurvey: DocumentUploadConfiguration<SuttDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<SuttDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<SuttDocumentType>[];
  generated: DocumentUploadConfiguration<SuttDocumentType>[];
}

interface IDataDocumentType {
  documentPersyaratan: SuttDocumentType[];
  documentSuratPernyataan: SuttDocumentType[];
  documentHasilSurvey: SuttDocumentType[];
  documentTeknis: SuttDocumentType[];
  documentDataPendukung: SuttDocumentType[];
  generated: SuttDocumentType[];
}
@Component({
  selector: 'app-sutt-view',
  templateUrl: './sutt-view.component.html',
  styleUrls: ['./sutt-view.component.less'],
})
export class SuttViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: Sutt;
  documents: Partial<DocumentUploadConfiguration<SuttDocumentType>>[] = [];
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
    documentPersyaratan: [...getSuttDocumentPersyaratanTypes()],
    documentSuratPernyataan: [...getSuttDocumentSuratPernyataanTypes()],
    documentHasilSurvey: [...getSuttDocumentHasilSurveyTypes()],
    documentTeknis: [...getSuttDocumentTeknisTypes()],
    documentDataPendukung: [...getSuttDocumentDataPendukungTypes()],
    generated: [...getSuttGeneratedTypes()],
  };

  SuttDocumentType = SuttDocumentType;
  SuttStatus = SuttStatus;

  constructor(
    private notification: NzNotificationService,
    private permitService: SuttService,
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
    const generatedDocuments = getSuttDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentSuratPernyataan: getSuttDocumentConfigurations(
        this.permitService,
        documentData.documentSuratPernyataan,
        this.documentConfigTypes.documentSuratPernyataan,
      ),
      documentPersyaratan: getSuttDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentHasilSurvey: getSuttDocumentConfigurations(
        this.permitService,
        documentData.documentHasilSurvey,
        this.documentConfigTypes.documentHasilSurvey,
      ),
      documentTeknis: getSuttDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentDataPendukung: getSuttDocumentConfigurations(
        this.permitService,
        documentData.documentDataPendukung,
        this.documentConfigTypes.documentDataPendukung,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === SuttDocumentType.SuratIjin &&
          this.detailData.lastStatus !== SuttStatus.Finished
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
