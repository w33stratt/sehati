import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewContainerRef,
} from '@angular/core';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { KerjaKerukReklamasiDocument } from '@app/core/models/gen/kerjaKerukReklamasiDocument';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { KerjaKerukReklamasiStatus } from '@app/core/models/gen/kerjaKerukReklamasiStatus';
import { Upload } from '@app/core/models/gen/upload';
import { KerjaKerukReklamasiService } from '@app/core/services/sehati/kerjaKerukReklamasi.service';
import {
  getKerukDanReklamasiBeritaAcara,
  getKerukDanReklamasiDocumentConfigurations,
  getKerukDanReklamasiDokumenPersyaratan,
  getKerukDanReklamasiDokumenPersyaratanAdministrasi,
  getKerukDanReklamasiDokumenTeknis,
  getKerukDanReklamasiGenerated,
  getKerukDanReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/keruk-dan-reklamasi.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentsBeritaAcara: KerjaKerukReklamasiDocument[];
  documentsPersyaratan: KerjaKerukReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocument[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocument[];
  documentsTeknis: KerjaKerukReklamasiDocument[];
  generated: KerjaKerukReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsPersyaratan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsTeknis: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  generated: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaKerukReklamasiDocumentType[];
  documentsPersyaratan: KerjaKerukReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocumentType[];
  documentsTeknis: KerjaKerukReklamasiDocumentType[];
  generated: KerjaKerukReklamasiDocumentType[];
}

@Component({
  selector: 'app-keruk-dan-reklamasi-view-documents',
  templateUrl: './keruk-dan-reklamasi-view-documents.component.html',
  styleUrls: ['./keruk-dan-reklamasi-view-documents.component.less'],
})
export class KerukDanReklamasiViewDocumentsComponent implements OnInit, OnChanges {
  @Input() data: KerjaKerukReklamasi;
  @Input() withGenerated?: boolean = false;

  KerjaKerukReklamasiDocumentType = KerjaKerukReklamasiDocumentType;
  KerjaKerukReklamasiStatus = KerjaKerukReklamasiStatus;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
    documentsPersyaratan: [],
    documentsPersyaratanAdministrasi: [],
    documentsSuratPermohonan: [],
    documentsTeknis: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getKerukDanReklamasiBeritaAcara()],
    documentsPersyaratan: [...getKerukDanReklamasiDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [...getKerukDanReklamasiDokumenPersyaratanAdministrasi()],
    documentsSuratPermohonan: [...getKerukDanReklamasiSuratPermohonan()],
    documentsTeknis: [...getKerukDanReklamasiDokumenTeknis()],
    generated: [...getKerukDanReklamasiGenerated()],
  };

  constructor(
    private notification: NzNotificationService,
    private kerjaKerukReklamasiService: KerjaKerukReklamasiService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
  ) {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.data?.currentValue) {
      this.initDocuments();
    }
  }

  initDocuments(): void {
    const { documents } = this.data;
    documents.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); // DESC sort by createdAt

    const dataDocument = {
      documentsBeritaAcara: [...documents].filter((it) =>
        this.documentConfigTypes.documentsBeritaAcara.includes(it.type),
      ),
      documentsPersyaratan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratan.includes(it.type),
      ),
      documentsPersyaratanAdministrasi: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratanAdministrasi.includes(it.type),
      ),
      documentsSuratPermohonan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsSuratPermohonan.includes(it.type),
      ),
      documentsTeknis: [...documents].filter((it) =>
        this.documentConfigTypes.documentsTeknis.includes(it.type),
      ),
      generated: [...documents].filter((it) => {
        if (it.type == KerjaKerukReklamasiDocumentType.SuratIjin) {
          return this.data.lastStatus == KerjaKerukReklamasiStatus.Finished;
        }
        return this.documentConfigTypes.generated.includes(it.type);
      }),
    };

    this.setupdocumentConfigs(dataDocument);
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

  setupdocumentConfigs(documentData: IDataDocument): void {
    const generatedDocuments = getKerukDanReklamasiDocumentConfigurations(
      this.kerjaKerukReklamasiService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentsBeritaAcara: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
      documentsPersyaratan: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
      ),
      documentsSuratPermohonan: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsTeknis: getKerukDanReklamasiDocumentConfigurations(
        this.kerjaKerukReklamasiService,
        documentData.documentsTeknis,
        this.documentConfigTypes.documentsTeknis,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === KerjaKerukReklamasiDocumentType.SuratIjin &&
          this.data.lastStatus !== KerjaKerukReklamasiStatus.Finished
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
}
