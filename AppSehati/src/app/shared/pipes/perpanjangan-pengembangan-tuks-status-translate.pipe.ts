import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengembanganTuksStatus } from "@app/core/models/gen/perpanjanganPengembanganTuksStatus";

@Pipe({
  name: 'perpanjanganPengembanganTuksStatusTranslate',
  pure: true
})
export class PerpanjanganPengembanganTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PerpanjanganPengembanganTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PerpanjanganPengembanganTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PerpanjanganPengembanganTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PerpanjanganPengembanganTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PerpanjanganPengembanganTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PerpanjanganPengembanganTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PerpanjanganPengembanganTuksStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PerpanjanganPengembanganTuksStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PerpanjanganPengembanganTuksStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PerpanjanganPengembanganTuksStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PerpanjanganPengembanganTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PerpanjanganPengembanganTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PerpanjanganPengembanganTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
