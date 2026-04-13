import { Pipe, PipeTransform } from "@angular/core";
import { PenyesuaianTersusStatus } from "@app/core/models/gen/penyesuaianTersusStatus";

@Pipe({
  name: 'penyesuaianTersusStatusTranslate',
  pure: true
})
export class PenyesuaianTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PenyesuaianTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PenyesuaianTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PenyesuaianTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PenyesuaianTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PenyesuaianTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PenyesuaianTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PenyesuaianTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PenyesuaianTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PenyesuaianTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PenyesuaianTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PenyesuaianTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PenyesuaianTersusStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PenyesuaianTersusStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case PenyesuaianTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PenyesuaianTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PenyesuaianTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
