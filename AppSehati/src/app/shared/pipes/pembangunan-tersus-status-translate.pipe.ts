import { Pipe, PipeTransform } from "@angular/core";
import { PembangunanTersusStatus } from "@app/core/models/gen/pembangunanTersusStatus";

@Pipe({
  name: 'pembangunanTersusStatusTranslate',
  pure: true
})
export class PembangunanTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PembangunanTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PembangunanTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PembangunanTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PembangunanTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PembangunanTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PembangunanTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PembangunanTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PembangunanTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PembangunanTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PembangunanTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PembangunanTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PembangunanTersusStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PembangunanTersusStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PembangunanTersusStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PembangunanTersusStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PembangunanTersusStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PembangunanTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PembangunanTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PembangunanTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
