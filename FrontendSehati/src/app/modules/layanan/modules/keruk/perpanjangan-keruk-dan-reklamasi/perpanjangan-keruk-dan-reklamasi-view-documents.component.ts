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
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import {
  getPerpanjanganKerukDanReklamasiBeritaAcara,
  getPerpanjanganKerukDanReklamasiDocumentConfigurations,
  getPerpanjanganKerukDanReklamasiDokumenPersyaratan,
  getPerpanjanganKerukDanReklamasiDokumenPersyaratanAdministrasi,
  getPerpanjanganKerukDanReklamasiGenerated,
  getPerpanjanganKerukDanReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/perpanjangan-keruk-dan-reklamasi.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentsBeritaAcara: KerjaKerukReklamasiDocument[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocument[];
  documentsPersyaratan: KerjaKerukReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocument[];
  generated: KerjaKerukReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsPersyaratan: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
  generated: DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaKerukReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaKerukReklamasiDocumentType[];
  documentsPersyaratan: KerjaKerukReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaKerukReklamasiDocumentType[];
  generated: KerjaKerukReklamasiDocumentType[];
}

@Component({
  selector: 'app-perpanjangan-keruk-dan-reklamasi-view-documents',
  templateUrl: './perpanjangan-keruk-dan-reklamasi-view-documents.component.html',
  styleUrls: ['./perpanjangan-keruk-dan-reklamasi-view-documents.component.less'],
})
export class PerpanjanganKerukDanReklamasiViewDocumentsComponent implements OnInit, OnChanges {
  @Input() data: KerjaKerukReklamasi;
  @Input() withGenerated?: boolean = false;

  KerjaKerukReklamasiDocumentType = KerjaKerukReklamasiDocumentType;
  KerjaKerukReklamasiStatus = KerjaKerukReklamasiStatus;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
    documentsSuratPermohonan: [],
    documentsPersyaratan: [],
    documentsPersyaratanAdministrasi: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getPerpanjanganKerukDanReklamasiBeritaAcara()],
    documentsSuratPermohonan: [...getPerpanjanganKerukDanReklamasiSuratPermohonan()],
    documentsPersyaratan: [...getPerpanjanganKerukDanReklamasiDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [
      ...getPerpanjanganKerukDanReklamasiDokumenPersyaratanAdministrasi(),
    ],
    generated: [...getPerpanjanganKerukDanReklamasiGenerated()],
  };

  constructor(
    private notification: NzNotificationService,
    private permitService: PerpanjanganKerjaKerukReklamasiService,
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
      documentsSuratPermohonan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsSuratPermohonan.includes(it.type),
      ),
      documentsPersyaratan: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratan.includes(it.type),
      ),
      documentsPersyaratanAdministrasi: [...documents].filter((it) =>
        this.documentConfigTypes.documentsPersyaratanAdministrasi.includes(it.type),
      ),
      generated: [...documents].filter((it) =>
        this.documentConfigTypes.generated.includes(it.type),
      ),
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
    const generatedDocuments = getPerpanjanganKerukDanReklamasiDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentsBeritaAcara: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
      documentsSuratPermohonan: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsPersyaratan: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getPerpanjanganKerukDanReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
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
