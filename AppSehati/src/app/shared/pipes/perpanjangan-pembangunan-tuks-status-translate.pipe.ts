import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPembangunanTuksStatus } from "@app/core/models/gen/perpanjanganPembangunanTuksStatus";

@Pipe({
  name: 'perpanjanganPembangunanTuksStatusTranslate',
  pure: true
})
export class PerpanjanganPembangunanTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PerpanjanganPembangunanTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PerpanjanganPembangunanTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PerpanjanganPembangunanTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PerpanjanganPembangunanTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PerpanjanganPembangunanTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PerpanjanganPembangunanTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PerpanjanganPembangunanTuksStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PerpanjanganPembangunanTuksStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PerpanjanganPembangunanTuksStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PerpanjanganPembangunanTuksStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PerpanjanganPembangunanTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PerpanjanganPembangunanTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PerpanjanganPembangunanTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
