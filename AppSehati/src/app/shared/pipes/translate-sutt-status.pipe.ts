import { Pipe, PipeTransform } from "@angular/core";
import { SuttStatus } from "@app/core/models/gen/suttStatus";

@Pipe({
  name: 'translateSuttStatus',
  pure: true
})
export class TranslateSuttStatusPipe implements PipeTransform {
  transform(item: SuttStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case SuttStatus.Submitted:
        translate = 'Diajukan';
        break;
      case SuttStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case SuttStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case SuttStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case SuttStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case SuttStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case SuttStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case SuttStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case SuttStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case SuttStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case SuttStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case SuttStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case SuttStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case SuttStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case SuttStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case SuttStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case SuttStatus.Finished:
        translate = 'Selesai';
        break;
      case SuttStatus.Revised:
        translate = 'Revisi';
        break;
      case SuttStatus.Rejected:
        translate = 'Ditolak';
        break;
      case SuttStatus.ReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
