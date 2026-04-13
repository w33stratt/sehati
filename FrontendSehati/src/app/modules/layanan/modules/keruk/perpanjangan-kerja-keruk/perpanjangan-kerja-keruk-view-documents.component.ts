import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewContainerRef,
} from '@angular/core';
import { KerjaKeruk } from '@app/core/models/gen/kerjaKeruk';
import { KerjaKerukDocument } from '@app/core/models/gen/kerjaKerukDocument';
import { KerjaKerukDocumentType } from '@app/core/models/gen/kerjaKerukDocumentType';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { KerjaKerukReklamasiStatus } from '@app/core/models/gen/kerjaKerukReklamasiStatus';
import { KerjaKerukStatus } from '@app/core/models/gen/kerjaKerukStatus';
import { Upload } from '@app/core/models/gen/upload';
import { PerpanjanganKerjaKerukService } from '@app/core/services/sehati/perpanjanganKerjaKeruk.service';
import {
  getPerpanjanganKerjaKerukDocumentBeritaAcara,
  getPerpanjanganKerjaKerukDocumentConfigurations,
  getPerpanjanganKerjaKerukDokumenPersyaratan,
  getPerpanjanganKerjaKerukDokumenPersyaratanAdministrasi,
  getPerpanjanganKerjaKerukGenerated,
  getPerpanjanganKerjaKerukSuratPermohonan,
} from '@app/modules/layanan/configs/keruk/perpanjangan-kerja-keruk-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface IDataDocument {
  documentsBeritaAcara: KerjaKerukDocument[];
  documentsSuratPermohonan: KerjaKerukDocument[];
  documentsPersyaratan: KerjaKerukDocument[];
  documentsPersyaratanAdministrasi: KerjaKerukDocument[];
  generated: KerjaKerukDocument[];
}

interface IDataDocumentConfig {
  documentsBeritaAcara: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  documentsSuratPermohonan: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  documentsPersyaratan: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  documentsPersyaratanAdministrasi: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
  generated: DocumentUploadConfiguration<KerjaKerukDocumentType>[];
}

interface IDataDocumentType {
  documentsBeritaAcara: KerjaKerukDocumentType[];
  documentsSuratPermohonan: KerjaKerukDocumentType[];
  documentsPersyaratan: KerjaKerukDocumentType[];
  documentsPersyaratanAdministrasi: KerjaKerukDocumentType[];
  generated: KerjaKerukDocumentType[];
}

@Component({
  selector: 'app-perpanjangan-kerja-keruk-view-documents',
  templateUrl: './perpanjangan-kerja-keruk-view-documents.component.html',
  styleUrls: ['./perpanjangan-kerja-keruk-view-documents.component.less'],
})
export class PerpanjanganKerjaKerukViewDocumentsComponent implements OnInit, OnChanges {
  @Input() data: KerjaKeruk;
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
    documentsBeritaAcara: [...getPerpanjanganKerjaKerukDocumentBeritaAcara()],
    documentsSuratPermohonan: [...getPerpanjanganKerjaKerukSuratPermohonan()],
    documentsPersyaratan: [...getPerpanjanganKerjaKerukDokumenPersyaratan()],
    documentsPersyaratanAdministrasi: [
      ...getPerpanjanganKerjaKerukDokumenPersyaratanAdministrasi(),
    ],
    generated: [...getPerpanjanganKerjaKerukGenerated()],
  };

  constructor(
    private notification: NzNotificationService,
    private permitService: PerpanjanganKerjaKerukService,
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
    const generatedDocuments = getPerpanjanganKerjaKerukDocumentConfigurations(
      this.permitService,
      documentData.generated,
      this.documentConfigTypes.generated,
    );

    this.documentConfigs = {
      documentsBeritaAcara: getPerpanjanganKerjaKerukDocumentConfigurations(
        this.permitService,
        documentData.documentsBeritaAcara,
        this.documentConfigTypes.documentsBeritaAcara,
      ),
      documentsSuratPermohonan: getPerpanjanganKerjaKerukDocumentConfigurations(
        this.permitService,
        documentData.documentsSuratPermohonan,
        this.documentConfigTypes.documentsSuratPermohonan,
      ),
      documentsPersyaratan: getPerpanjanganKerjaKerukDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratan,
        this.documentConfigTypes.documentsPersyaratan,
      ),
      documentsPersyaratanAdministrasi: getPerpanjanganKerjaKerukDocumentConfigurations(
        this.permitService,
        documentData.documentsPersyaratanAdministrasi,
        this.documentConfigTypes.documentsPersyaratanAdministrasi,
      ),
      generated: [...generatedDocuments].map((it) => {
        if (
          it.documentType === KerjaKerukDocumentType.SuratIjin &&
          this.data.lastStatus !== KerjaKerukStatus.Finished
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
