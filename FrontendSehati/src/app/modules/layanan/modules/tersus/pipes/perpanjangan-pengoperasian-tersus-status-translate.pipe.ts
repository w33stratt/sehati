import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengoperasianTersusStatus } from "@app/core/models/gen/perpanjanganPengoperasianTersusStatus";

@Pipe({
  name: 'perpanjanganPengoperasianTersusStatusTranslate',
  pure: true
})
export class PerpanjanganPengoperasianTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PerpanjanganPengoperasianTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PerpanjanganPengoperasianTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PerpanjanganPengoperasianTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PerpanjanganPengoperasianTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PerpanjanganPengoperasianTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PerpanjanganPengoperasianTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PerpanjanganPengoperasianTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PerpanjanganPengoperasianTersusStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PerpanjanganPengoperasianTersusStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PerpanjanganPengoperasianTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PerpanjanganPengoperasianTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PerpanjanganPengoperasianTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
