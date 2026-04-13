import { Pipe, PipeTransform } from "@angular/core";
import { PengembanganTersusStatus } from "@app/core/models/gen/pengembanganTersusStatus";

@Pipe({
  name: 'pengembanganTersusStatusTranslate',
  pure: true
})
export class PengembanganTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PengembanganTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PengembanganTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PengembanganTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PengembanganTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PengembanganTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PengembanganTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PengembanganTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PengembanganTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PengembanganTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PengembanganTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PengembanganTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PengembanganTersusStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PengembanganTersusStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PengembanganTersusStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PengembanganTersusStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PengembanganTersusStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PengembanganTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PengembanganTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PengembanganTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
