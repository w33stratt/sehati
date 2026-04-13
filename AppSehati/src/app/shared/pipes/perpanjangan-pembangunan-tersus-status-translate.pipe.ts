import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPembangunanTersusStatus } from "@app/core/models/gen/perpanjanganPembangunanTersusStatus";

@Pipe({
  name: 'perpanjanganPembangunanTersusStatusTranslate',
  pure: true
})
export class PerpanjanganPembangunanTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PerpanjanganPembangunanTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PerpanjanganPembangunanTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PerpanjanganPembangunanTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PerpanjanganPembangunanTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PerpanjanganPembangunanTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PerpanjanganPembangunanTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PerpanjanganPembangunanTersusStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PerpanjanganPembangunanTersusStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PerpanjanganPembangunanTersusStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PerpanjanganPembangunanTersusStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PerpanjanganPembangunanTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PerpanjanganPembangunanTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PerpanjanganPembangunanTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
