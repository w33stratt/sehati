import { Pipe, PipeTransform } from "@angular/core";
import { PenyesuaianTersusStatus } from "@app/core/models/gen/penyesuaianTersusStatus";

@Pipe({
  name: 'penyesuaianTersusStatusColor',
  pure: true
})
export class PenyesuaianTersusStatusColorPipe implements PipeTransform {
  transform(item: PenyesuaianTersusStatus): string {
    switch (item) {
      case PenyesuaianTersusStatus.Submitted:
        return 'blue';
      case PenyesuaianTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PenyesuaianTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PenyesuaianTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PenyesuaianTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PenyesuaianTersusStatus.ReturnedByKasubdit:
        return 'purple'
       case PenyesuaianTersusStatus.ApprovedByDirektur:
        return 'green'
       case PenyesuaianTersusStatus.ReturnedByDirektur:
        return 'purple'
       case PenyesuaianTersusStatus.ApprovedByKabagHukum:
        return 'green'
       case PenyesuaianTersusStatus.ReturnedByKabagHukum:
        return 'purple'
       case PenyesuaianTersusStatus.BillingGenerated:
        return 'orange'
       case PenyesuaianTersusStatus.InvoiceGenerated:
        return 'cyan'
       case PenyesuaianTersusStatus.Finished:
        return 'darkgreen'
      case PenyesuaianTersusStatus.Revised:
        return 'magenta';
      case PenyesuaianTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
