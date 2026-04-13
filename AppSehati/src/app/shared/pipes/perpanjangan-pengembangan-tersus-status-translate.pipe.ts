import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/perpanjanganPengembanganTersusStatus";

@Pipe({
  name: 'perpanjanganPengembanganTersusStatusTranslate',
  pure: true
})
export class PerpanjanganPengembanganTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PerpanjanganPengembanganTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PerpanjanganPengembanganTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PerpanjanganPengembanganTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PerpanjanganPengembanganTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PerpanjanganPengembanganTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PerpanjanganPengembanganTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PerpanjanganPengembanganTersusStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PerpanjanganPengembanganTersusStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PerpanjanganPengembanganTersusStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PerpanjanganPengembanganTersusStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PerpanjanganPengembanganTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PerpanjanganPengembanganTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PerpanjanganPengembanganTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
