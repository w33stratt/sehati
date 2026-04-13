import { Pipe, PipeTransform } from "@angular/core";
import { PenyesuaianTuksStatus } from "@app/core/models/gen/penyesuaianTuksStatus";

@Pipe({
  name: 'penyesuaianTuksStatusTranslate',
  pure: true
})
export class PenyesuaianTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PenyesuaianTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PenyesuaianTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PenyesuaianTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PenyesuaianTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PenyesuaianTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PenyesuaianTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PenyesuaianTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PenyesuaianTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PenyesuaianTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PenyesuaianTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PenyesuaianTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PenyesuaianTuksStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PenyesuaianTuksStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PenyesuaianTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PenyesuaianTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PenyesuaianTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
