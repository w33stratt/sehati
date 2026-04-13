import { Component, Input, OnInit, ViewContainerRef } from '@angular/core';
import { InquiryNibLegalResponseDto } from '@app/core/models/gen/inquiryNibLegalResponseDto';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { Upload } from '@app/core/models/gen/upload';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import {
  getAllSiukakDocumentTypes,
  getSiukakDocumentConfigurations,
} from '@app/modules/layanan/configs/siukak/siukak-document.config';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-siukak-view',
  templateUrl: './siukak-view.component.html',
  styleUrls: ['./siukak-view.component.less'],
})
export class SiukakViewComponent implements OnInit {
  @Input() permitId: number;

  permit: Siukak;
  documents: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] = [];
  documentsInfos: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] =
  [];
  auditDocuments: Partial<DocumentUploadConfiguration<SiukakDocumentType>>[] = [];
  ossData: InquiryNibLegalResponseDto = {
    personsInCharge: [],
    shareholders: [],
  };

  documentTypes: SiukakDocumentType[] = [
    SiukakDocumentType.DaftarKapal,
    SiukakDocumentType.ManningAgreement,
    SiukakDocumentType.CommercialRegistration,
    SiukakDocumentType.SuratKuasaPemilikKapal,
    SiukakDocumentType.AktaPendirian,
    SiukakDocumentType.DaftarPelaut,
    SiukakDocumentType.SuratPenunjukanPemilikKapal,
    SiukakDocumentType.KesepakatanKerjasamaSerikatPekerja,
    SiukakDocumentType.PerjanjianKerjaLaut,
    SiukakDocumentType.KtpPemilikKapal,
    SiukakDocumentType.BuktiKepemilikanKantor,
    SiukakDocumentType.DokumenManajemenMutu,
    SiukakDocumentType.DaftarTenagaAhli,
    SiukakDocumentType.EvaluationInvoice,
    SiukakDocumentType.EvaluationReceipt,
    SiukakDocumentType.Invoice,
    SiukakDocumentType.Receipt,
    SiukakDocumentType.SuratIjin,
    SiukakDocumentType.Lainnya,
  ];
  documentWithInfos: SiukakDocumentType[] = [
    SiukakDocumentType.AktaPendirian,
    SiukakDocumentType.AktaPengesahan,
    SiukakDocumentType.NpwpPemilik,
  ];
  auditDocumentTypes: SiukakDocumentType[] = [
    SiukakDocumentType.HasilVerifikasiAudit,
    SiukakDocumentType.AuditPlan,
    SiukakDocumentType.AbsensiEvaluator,
    SiukakDocumentType.Kesimpulan,
    SiukakDocumentType.SuratPerintahTugasEvaluator,
    SiukakDocumentType.DokumentasiPelaksanaanAudit,
    SiukakDocumentType.DokumenPemenuhanNC,
  ];
  documentWithoutInfos: number[] = [
    ...this.documentTypes.filter((x) => !this.documentWithInfos.includes(x)),
  ];

  SiukakDocumentType = SiukakDocumentType;

  constructor(
    private notification: NzNotificationService,
    private siukakService: SiukakService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) {}

  ngOnInit(): void {
    this.permitId && this.fetch(this.permitId);
  }

  fetch(id: number): void {
    this.siukakService
      .getAsync(id, { queryType: 'view' })
      .subscribe((entity) => {
        this.permit = entity;
        this.ossData = JSON.parse(entity.ossData);
        this.documents = getSiukakDocumentConfigurations(
          this.siukakService,
          entity.documents,
          this.documentWithoutInfos
        );
        this.documentsInfos = getSiukakDocumentConfigurations(
          this.siukakService,
          entity.documents,
          this.documentWithInfos
        );
        this.auditDocuments = getSiukakDocumentConfigurations(
          this.siukakService,
          entity.documents,
          this.auditDocumentTypes
        );
      });
  }

  downloadFile(upload: Upload): void {
    let urlParts = upload.url.split('/');
    this.documents[0].downloadFn(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showFilePreviewModal(upload: Upload): void {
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
    instance.download$ = this.documents[0].downloadFn(
      upload.url.split('/')[0],
      upload.url.split('/')[1],
      null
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
