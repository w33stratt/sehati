import { Pipe, PipeTransform } from "@angular/core";
import { PembangunanTuksStatus } from "@app/core/models/gen/pembangunanTuksStatus";

@Pipe({
  name: 'pembangunanTuksStatusTranslate',
  pure: true
})
export class PembangunanTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PembangunanTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PembangunanTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PembangunanTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PembangunanTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PembangunanTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PembangunanTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PembangunanTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PembangunanTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PembangunanTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PembangunanTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PembangunanTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PembangunanTuksStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PembangunanTuksStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PembangunanTuksStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PembangunanTuksStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PembangunanTuksStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PembangunanTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PembangunanTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PembangunanTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
