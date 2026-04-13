import { Pipe, PipeTransform } from '@angular/core';
import { RsoStatus } from '@app/core/models/gen/rsoStatus';

@Pipe({
  name: 'rsoStatusTranslate',
  pure: true,
})
export class RsoStatusTranslatePipe implements PipeTransform {
  transform(item: RsoStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case RsoStatus.Submitted:
        translate = 'Diajukan';
        break;
      case RsoStatus.AuditDateAssigned:
        translate = 'Tanggal Presentasi Ditentukan';
        break;
      case RsoStatus.PresentationUpload:
        translate = 'Berita Acara Presentasi Terunggah';
        break;
      case RsoStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case RsoStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case RsoStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case RsoStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case RsoStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case RsoStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case RsoStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case RsoStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case RsoStatus.ApprovedByKabagHukum:
        translate = 'Disetujui oleh Kabag Hukum';
        break;
      case RsoStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan oleh Kabag Hukum';
        break;
      case RsoStatus.ApprovedBySesdit:
        translate = 'Disetujui oleh Sesdit';
        break;
      case RsoStatus.ReturnedBySesdit:
        translate = 'Dikembalikan oleh Sesdit';
        break;
      case RsoStatus.ApprovedByDirjen:
        translate = 'Disetujui oleh Dirjen';
        break;
      case RsoStatus.ReturnedByDirjen:
        translate = 'Dikembalikan oleh Dirjen';
        break;
      case RsoStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case RsoStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case RsoStatus.ReceiptGenerated:
        translate = 'Lunas';
        break;
      case RsoStatus.Finished:
        translate = 'Selesai';
        break;
      case RsoStatus.Revised:
        translate = 'Revisi';
        break;
      case RsoStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
