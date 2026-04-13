import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewContainerRef,
} from '@angular/core';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { KerjaReklamasiDocument } from '@app/core/models/gen/kerjaReklamasiDocument';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { KerjaReklamasiStatus } from '@app/core/models/gen/kerjaReklamasiStatus';
import { Upload } from '@app/core/models/gen/upload';
import { KerjaReklamasiService } from '@app/core/services/sehati/kerjaReklamasi.service';
import {
  getKerjaReklamasiBeritaAcara,
  getKerjaReklamasiDocumentConfigurations,
  getKerjaReklamasiDokumenPersyaratan,
  getKerjaReklamasiDokumenPersyaratanAdministrasi,
  getKerjaReklamasiGenerated,
  getKerjaReklamasiPersyaratanTeknis,
  getKerjaReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/kerja-reklamasi-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentsBeritaAcara: KerjaReklamasiDocument[];
  documentsPersyaratan: KerjaReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaReklamasiDocument[];
  documentsPersyaratanTeknis: KerjaReklamasiDocument[];
  documentsSuratPermohonan: KerjaReklamasiDocument[];
  generated: KerjaReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsPersyaratan: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsPersyaratanTeknis: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  generated: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaReklamasiDocumentType[];
  documentsPersyaratan: KerjaReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaReklamasiDocumentType[];
  documentsPersyaratanTeknis: KerjaReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaReklamasiDocumentType[];
  generated: KerjaReklamasiDocumentType[];
}

@Component({
  selector: 'app-kerja-reklamasi-view-documents',
  templateUrl: './kerja-reklamasi-view-documents.component.html',
  styleUrls: ['./kerja-reklamasi-view-documents.component.less'],
})
export class KerjaReklamasiViewDocumentsComponent implements OnInit, OnChanges {
  @Input() data: KerjaReklamasi;
  @Input() withGenerated?: boolean = false;

  KerjaReklamasiDocumentType = KerjaReklamasiDocumentType;
  KerjaReklamasiStatus = KerjaReklamasiStatus;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
    documentsPersyaratan: [],
    documentsPersyaratanAdministrasi: [],
    documentsPersyaratanTeknis: [],
    documentsSuratPermohonan: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getKerjaReklamasiBeritaAcara()],
    documentsPersyaratan: [...getKerjaReklamasiDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [...getKerjaReklamasiDokumenPersyaratanAdministrasi()],
    documentsPersyaratanTeknis: [...getKerjaReklamasiPersyaratanTeknis()],
    documentsSuratPermohonan: [...getKerjaReklamasiSuratPermohonan()],
    generated: [...getKerjaReklamasiGenerated()],
  };

  constructor(
    private notification: NzNotificationService,
    private KerjaReklamasiService: KerjaReklamasiService,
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
      documentsPersyaratanTeknis: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratanTeknis.includes(it.type),
      ),
      documentsSuratPermohonan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsSuratPermohonan.includes(it.type),
      ),
      generated: [...documents].filter((it) => {
        if (it.type == KerjaReklamasiDocumentType.SuratIjin) {
          return this.data.lastStatus == KerjaReklamasiStatus.Finished;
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
    const generatedDocuments = getKerjaReklamasiDocumentConfigurations(
      this.KerjaReklamasiService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentsBeritaAcara: getKerjaReklamasiDocumentConfigurations(
        this.KerjaReklamasiService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
      documentsPersyaratan: getKerjaReklamasiDocumentConfigurations(
        this.KerjaReklamasiService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getKerjaReklamasiDocumentConfigurations(
        this.KerjaReklamasiService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
      ),
      documentsPersyaratanTeknis: getKerjaReklamasiDocumentConfigurations(
        this.KerjaReklamasiService,
        documentData.documentsPersyaratanTeknis,
        this.documentConfigTypes.documentsPersyaratanTeknis,
      ),
      documentsSuratPermohonan: getKerjaReklamasiDocumentConfigurations(
        this.KerjaReklamasiService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === KerjaReklamasiDocumentType.SuratIjin &&
          this.data.lastStatus !== KerjaReklamasiStatus.Finished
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
