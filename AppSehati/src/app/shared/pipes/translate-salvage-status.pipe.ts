import { Pipe, PipeTransform } from "@angular/core";
import { SalvageStatus } from "@app/core/models/gen/salvageStatus";

@Pipe({
  name: 'translateSalvageStatus',
  pure: true
})
export class TranslateSalvageStatusPipe implements PipeTransform {
  transform(item: SalvageStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case SalvageStatus.Submitted:
        translate = 'Diajukan';
        break;
      case SalvageStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case SalvageStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case SalvageStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case SalvageStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case SalvageStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case SalvageStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case SalvageStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case SalvageStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case SalvageStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case SalvageStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case SalvageStatus.Finished:
        translate = 'Selesai';
        break;
      case SalvageStatus.Revised:
        translate = 'Revisi';
        break;
      case SalvageStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
