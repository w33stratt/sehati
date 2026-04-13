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
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import {
  getPerpanjanganKerjaReklamasiBeritaAcara,
  getPerpanjanganKerjaReklamasiDocumentConfigurations,
  getPerpanjanganKerjaReklamasiDokumenPersyaratan,
  getPerpanjanganKerjaReklamasiDokumenPersyaratanAdministrasi,
  getPerpanjanganKerjaReklamasiGenerated,
  getPerpanjanganKerjaReklamasiSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/perpanjangan-kerja-reklamasi-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentsBeritaAcara: KerjaReklamasiDocument[];
  documentsSuratPermohonan: KerjaReklamasiDocument[];
  documentsPersyaratan: KerjaReklamasiDocument[];
  documentsPersyaratanAdministrasi: KerjaReklamasiDocument[];
  generated: KerjaReklamasiDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsPersyaratan: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
  generated: DocumentUploadConfiguration<KerjaReklamasiDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaReklamasiDocumentType[];
  documentsSuratPermohonan: KerjaReklamasiDocumentType[];
  documentsPersyaratan: KerjaReklamasiDocumentType[];
  documentsPersyaratanAdministrasi: KerjaReklamasiDocumentType[];
  generated: KerjaReklamasiDocumentType[];
}

@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-view-documents',
  templateUrl: './perpanjangan-kerja-reklamasi-view-documents.component.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi-view-documents.component.less'],
})
export class PerpanjanganKerjaReklamasiViewDocumentsComponent implements OnInit, OnChanges {
  @Input() data: KerjaReklamasi;
  @Input() withGenerated?: boolean = false;

  KerjaReklamasiDocumentType = KerjaReklamasiDocumentType;
  KerjaReklamasiStatus = KerjaReklamasiStatus;

  documentConfigs: IDataDocumentConfig = {
    documentsBeritaAcara: [],
    documentsSuratPermohonan: [],
    documentsPersyaratan: [],
    documentsPersyaratanAdministrasi: [],
    generated: [],
  };

  documentConfigTypes: IDataDocumentType = {
    documentsBeritaAcara: [...getPerpanjanganKerjaReklamasiBeritaAcara()],
    documentsSuratPermohonan: [...getPerpanjanganKerjaReklamasiSuratPermohonan()],
    documentsPersyaratan: [...getPerpanjanganKerjaReklamasiDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [
      ...getPerpanjanganKerjaReklamasiDokumenPersyaratanAdministrasi(),
    ],
    generated: [...getPerpanjanganKerjaReklamasiGenerated()],
  };

  constructor(
    private notification: NzNotificationService,
    private permitService: PerpanjanganKerjaReklamasiService,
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
    const generatedDocuments = getPerpanjanganKerjaReklamasiDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentsBeritaAcara: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
      documentsSuratPermohonan: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsPersyaratan: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getPerpanjanganKerjaReklamasiDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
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
