import { Pipe, PipeTransform } from "@angular/core";
import { PengembanganTuksStatus } from "@app/core/models/gen/pengembanganTuksStatus";

@Pipe({
  name: 'pengembanganTuksStatusTranslate',
  pure: true
})
export class PengembanganTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PengembanganTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PengembanganTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PengembanganTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PengembanganTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PengembanganTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PengembanganTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PengembanganTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PengembanganTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PengembanganTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PengembanganTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PengembanganTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PengembanganTuksStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PengembanganTuksStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PengembanganTuksStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PengembanganTuksStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PengembanganTuksStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PengembanganTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PengembanganTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PengembanganTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
