import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PemanfaatanInstalasiPerairan } from '@app/core/models/gen/pemanfaatanInstalasiPerairan';
import { PemanfaatanInstalasiPerairanDocument } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocument';
import { PemanfaatanInstalasiPerairanDocumentType } from '@app/core/models/gen/pemanfaatanInstalasiPerairanDocumentType';
import { PemanfaatanInstalasiPerairanStatus } from '@app/core/models/gen/pemanfaatanInstalasiPerairanStatus';
import { Upload } from '@app/core/models/gen/upload';
import { PemanfaatanInstalasiPerairanService } from '@app/core/services/sehati/pemanfaatanInstalasiPerairan.service';
import {
  getPemanfaatanInstalasiPerairanDataDukungTypes,
  getPemanfaatanInstalasiPerairanDocumentConfigurations,
  getPemanfaatanInstalasiPerairanDokumenPersyaratanTypes,
  getPemanfaatanInstalasiPerairanDokumenRekomendasiTypes,
  getPemanfaatanInstalasiPerairanDokumenTeknisTypes,
  getPemanfaatanInstalasiPerairanGeneratedTypes,
} from '@app/modules/layanan/configs/kplp/pemanfaatan-instalasi-perairan-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentPersyaratan: PemanfaatanInstalasiPerairanDocument[];
  documentTeknis: PemanfaatanInstalasiPerairanDocument[];
  documentRekomendasi: PemanfaatanInstalasiPerairanDocument[];
  documentDataPendukung: PemanfaatanInstalasiPerairanDocument[];
  generated: PemanfaatanInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentPersyaratan: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  documentRekomendasi: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
  generated: DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentPersyaratan: PemanfaatanInstalasiPerairanDocumentType[];
  documentTeknis: PemanfaatanInstalasiPerairanDocumentType[];
  documentRekomendasi: PemanfaatanInstalasiPerairanDocumentType[];
  documentDataPendukung: PemanfaatanInstalasiPerairanDocumentType[];
  generated: PemanfaatanInstalasiPerairanDocumentType[];
}
@Component({
  selector: 'app-pemanfaatan-instalasi-perairan-view',
  templateUrl: './pemanfaatan-instalasi-perairan-view.component.html',
  styleUrls: ['./pemanfaatan-instalasi-perairan-view.component.less'],
})
export class PemanfaatanInstalasiPerairanViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: PemanfaatanInstalasiPerairan;
  documents: Partial<DocumentUploadConfiguration<PemanfaatanInstalasiPerairanDocumentType>>[] = [];
  layananOss: ILayananOss;

  documentConfigs: IDataDocumentConfig = {
    documentPersyaratan: [],
    documentTeknis: [],
    documentRekomendasi: [],
    documentDataPendukung: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentPersyaratan: [...getPemanfaatanInstalasiPerairanDokumenPersyaratanTypes()],
    documentTeknis: [...getPemanfaatanInstalasiPerairanDokumenTeknisTypes()],
    documentRekomendasi: [...getPemanfaatanInstalasiPerairanDokumenRekomendasiTypes()],
    documentDataPendukung: [...getPemanfaatanInstalasiPerairanDataDukungTypes()],
    generated: [...getPemanfaatanInstalasiPerairanGeneratedTypes()],
  };

  PemanfaatanInstalasiPerairanDocumentType = PemanfaatanInstalasiPerairanDocumentType;
  PemanfaatanInstalasiPerairanStatus = PemanfaatanInstalasiPerairanStatus;

  constructor(
    private notification: NzNotificationService,
    private permitService: PemanfaatanInstalasiPerairanService,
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
        documentPersyaratan: [...documents].filter((it) =>
          this.documentConfigTypes.documentPersyaratan.includes(it.type),
        ),
        documentTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentTeknis.includes(it.type),
        ),
        documentRekomendasi: [...documents].filter((it) =>
          this.documentConfigTypes.documentRekomendasi.includes(it.type),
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
    const generatedDocuments = getPemanfaatanInstalasiPerairanDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentPersyaratan: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentTeknis: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentRekomendasi: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentRekomendasi,
        this.documentConfigTypes.documentRekomendasi,
      ),
      documentDataPendukung: getPemanfaatanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentDataPendukung,
        this.documentConfigTypes.documentDataPendukung,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === PemanfaatanInstalasiPerairanDocumentType.SuratIjin &&
          this.detailData.lastStatus !== PemanfaatanInstalasiPerairanStatus.Finished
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
