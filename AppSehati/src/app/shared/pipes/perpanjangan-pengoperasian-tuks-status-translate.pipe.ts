import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/perpanjanganPengoperasianTuksStatus";

@Pipe({
  name: 'perpanjanganPengoperasianTuksStatusTranslate',
  pure: true
})
export class PerpanjanganPengoperasianTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PerpanjanganPengoperasianTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PerpanjanganPengoperasianTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PerpanjanganPengoperasianTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PerpanjanganPengoperasianTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PerpanjanganPengoperasianTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PerpanjanganPengoperasianTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PerpanjanganPengoperasianTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PerpanjanganPengoperasianTuksStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PerpanjanganPengoperasianTuksStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PerpanjanganPengoperasianTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PerpanjanganPengoperasianTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PerpanjanganPengoperasianTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
