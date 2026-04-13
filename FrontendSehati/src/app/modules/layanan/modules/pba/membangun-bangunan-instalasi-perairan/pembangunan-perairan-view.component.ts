import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { ILayananOss } from '@app/core/models/gen/iLayananOss';
import { PembangunanInstalasiPerairan } from '@app/core/models/gen/pembangunanInstalasiPerairan';
import { PembangunanInstalasiPerairanDocument } from '@app/core/models/gen/pembangunanInstalasiPerairanDocument';
import { PembangunanInstalasiPerairanDocumentType } from '@app/core/models/gen/pembangunanInstalasiPerairanDocumentType';
import { PembangunanInstalasiPerairanStatus } from '@app/core/models/gen/pembangunanInstalasiPerairanStatus';
import { Upload } from '@app/core/models/gen/upload';
import { PembangunanInstalasiPerairanService } from '@app/core/services/sehati/pembangunanInstalasiPerairan.service';
import {
  getPembangunanInstalasiPerairanDocumentConfigurations,
  getPembangunanInstalasiPerairanDokumenDataPendukungTypes,
  getPembangunanInstalasiPerairanDokumenHasilKajianTypes,
  getPembangunanInstalasiPerairanDokumenHasilSurveyTypes,
  getPembangunanInstalasiPerairanDokumenSuratPernyataanTypes,
  getPembangunanInstalasiPerairanDokumenTeknisTypes,
  getPembangunanInstalasiPerairanDokumenUntukIzinMembangunTypes,
  getPembangunanInstalasiPerairanGeneratedTypes,
  getSPembangunanInstalasiPerairanDokumenPersyaratanTypes,
} from '@app/modules/layanan/configs/kplp/izin-membangun-bangunan-instalasi-perairan-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentSuratPernyataan: PembangunanInstalasiPerairanDocument[];
  documentPersyaratan: PembangunanInstalasiPerairanDocument[];
  documentIzinMembangunInstalasi: PembangunanInstalasiPerairanDocument[];
  documentHasilSurvey: PembangunanInstalasiPerairanDocument[];
  documentTeknis: PembangunanInstalasiPerairanDocument[];
  documentHasilKajian: PembangunanInstalasiPerairanDocument[];
  documentDataPendukung: PembangunanInstalasiPerairanDocument[];
  generated: PembangunanInstalasiPerairanDocument[];
}

interface IDataDocumentConfig {
  documentSuratPernyataan: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentPersyaratan: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentIzinMembangunInstalasi: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentHasilSurvey: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentTeknis: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentHasilKajian: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  documentDataPendukung: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
  generated: DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>[];
}

interface IDataDocumentType {
  documentSuratPernyataan: PembangunanInstalasiPerairanDocumentType[];
  documentPersyaratan: PembangunanInstalasiPerairanDocumentType[];
  documentIzinMembangunInstalasi: PembangunanInstalasiPerairanDocumentType[];
  documentHasilSurvey: PembangunanInstalasiPerairanDocumentType[];
  documentTeknis: PembangunanInstalasiPerairanDocumentType[];
  documentHasilKajian: PembangunanInstalasiPerairanDocumentType[];
  documentDataPendukung: PembangunanInstalasiPerairanDocumentType[];
  generated: PembangunanInstalasiPerairanDocumentType[];
}
@Component({
  selector: 'app-pembangunan-perairan-view',
  templateUrl: './pembangunan-perairan-view.component.html',
  styleUrls: ['./pembangunan-perairan-view.component.less'],
})
export class PembangunanInstalasiPerairanViewComponent implements OnInit {
  @Input() permitId: number;

  detailData: PembangunanInstalasiPerairan;
  documents: Partial<DocumentUploadConfiguration<PembangunanInstalasiPerairanDocumentType>>[] = [];
  layananOss: ILayananOss;

  documentConfigs: IDataDocumentConfig = {
    documentSuratPernyataan: [],
    documentPersyaratan: [],
    documentIzinMembangunInstalasi: [],
    documentHasilSurvey: [],
    documentTeknis: [],
    documentHasilKajian: [],
    documentDataPendukung: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentSuratPernyataan: [...getPembangunanInstalasiPerairanDokumenSuratPernyataanTypes()],
    documentPersyaratan: [...getSPembangunanInstalasiPerairanDokumenPersyaratanTypes()],
    documentIzinMembangunInstalasi: [
      ...getPembangunanInstalasiPerairanDokumenUntukIzinMembangunTypes(),
    ],
    documentHasilSurvey: [...getPembangunanInstalasiPerairanDokumenHasilSurveyTypes()],
    documentTeknis: [...getPembangunanInstalasiPerairanDokumenTeknisTypes()],
    documentHasilKajian: [...getPembangunanInstalasiPerairanDokumenHasilKajianTypes()],
    documentDataPendukung: [...getPembangunanInstalasiPerairanDokumenDataPendukungTypes()],
    generated: [...getPembangunanInstalasiPerairanGeneratedTypes()],
  };

  PembangunanInstalasiPerairanDocumentType = PembangunanInstalasiPerairanDocumentType;
  PembangunanInstalasiPerairanStatus = PembangunanInstalasiPerairanStatus;

  constructor(
    private notification: NzNotificationService,
    private permitService: PembangunanInstalasiPerairanService,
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
        documentIzinMembangunInstalasi: [...documents].filter((it) =>
          this.documentConfigTypes.documentIzinMembangunInstalasi.includes(it.type),
        ),
        documentHasilSurvey: [...documents].filter((it) =>
          this.documentConfigTypes.documentHasilSurvey.includes(it.type),
        ),
        documentTeknis: [...documents].filter((it) =>
          this.documentConfigTypes.documentTeknis.includes(it.type),
        ),
        documentHasilKajian: [...documents].filter((it) =>
          this.documentConfigTypes.documentHasilKajian.includes(it.type),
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
    const generatedDocuments = getPembangunanInstalasiPerairanDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentSuratPernyataan: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentSuratPernyataan,
        this.documentConfigTypes.documentSuratPernyataan,
      ),
      documentPersyaratan: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentPersyaratan,
        this.documentConfigTypes.documentPersyaratan,
      ),
      documentIzinMembangunInstalasi: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentIzinMembangunInstalasi,
        this.documentConfigTypes.documentIzinMembangunInstalasi,
      ),
      documentHasilSurvey: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentHasilSurvey,
        this.documentConfigTypes.documentHasilSurvey,
      ),
      documentTeknis: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentTeknis,
        this.documentConfigTypes.documentTeknis,
      ),
      documentHasilKajian: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentHasilKajian,
        this.documentConfigTypes.documentHasilKajian,
      ),
      documentDataPendukung: getPembangunanInstalasiPerairanDocumentConfigurations(
        this.permitService,
        documentData.documentDataPendukung,
        this.documentConfigTypes.documentDataPendukung,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === PembangunanInstalasiPerairanDocumentType.SuratIjin &&
          this.detailData.lastStatus !== PembangunanInstalasiPerairanStatus.Finished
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
