import { Pipe, PipeTransform } from '@angular/core';
import { SiukakStatus } from '@app/core/models/gen/siukakStatus';

@Pipe({
  name: 'translateSiukakStatus',
  pure: true,
})
export class TranslateSiukakStatusPipe implements PipeTransform {
  transform(item: SiukakStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case SiukakStatus.Submitted:
        translate = 'Diajukan';
        break;
      case SiukakStatus.ApprovedByPtsa:
        translate = 'Disetujui PTSA';
        break;
      case SiukakStatus.EvaluatorAssigned:
        translate = 'Auditor Ditugaskan';
        break;
      case SiukakStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case SiukakStatus.VerifiedByEvaluator:
        translate = 'Diverifikasi Auditor';
        break;
      case SiukakStatus.RequiringNCToBeUploaded:
        translate = 'Menunggu NC Diunggah';
        break;
      case SiukakStatus.NCUploaded:
        translate = 'NC Telah Diunggah';
        break;
      case SiukakStatus.EvaluationBillingGenerated:
        translate = 'Kode Billing Audit Terbuat';
        break;
      case SiukakStatus.EvaluationInvoiceGenerated:
        translate = 'Menunggu Pembayaran Audit';
        break;
      case SiukakStatus.EvaluationReceiptGenerated:
        translate = 'PNBP Pemeriksaan LUNAS';
        break;
      case SiukakStatus.ApprovedByKasi:
        translate = 'Disetujui Kasi';
        break;
      case SiukakStatus.ReturnedByKasi:
        translate = 'Dikembalikan Kasi';
        break;
      case SiukakStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case SiukakStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case SiukakStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case SiukakStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case SiukakStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case SiukakStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case SiukakStatus.PermitNumberAssigned:
        translate = 'Nomor Izin Ditentukan';
        break;
      case SiukakStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case SiukakStatus.ReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
      case SiukakStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case SiukakStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case SiukakStatus.ReceiptGenerated:
        translate = 'PNBP Lunas';
        break;
      case SiukakStatus.SignedByDirjen:
        translate = 'Ditandatangani Dirjen';
        break;
      case SiukakStatus.Finished:
        translate = 'Selesai';
        break;
      case SiukakStatus.Revised:
        translate = 'Revisi';
        break;
      case SiukakStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
