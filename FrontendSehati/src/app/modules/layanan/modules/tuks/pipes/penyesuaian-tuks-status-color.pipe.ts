import { Pipe, PipeTransform } from "@angular/core";
import { PenyesuaianTuksStatus } from "@app/core/models/gen/penyesuaianTuksStatus";

@Pipe({
  name: 'penyesuaianTuksStatusColor',
  pure: true
})
export class PenyesuaianTuksStatusColorPipe implements PipeTransform {
  transform(item: PenyesuaianTuksStatus): string {
    switch (item) {
      case PenyesuaianTuksStatus.Submitted:
        return 'blue';
      case PenyesuaianTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PenyesuaianTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PenyesuaianTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PenyesuaianTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PenyesuaianTuksStatus.ReturnedByKasubdit:
        return 'purple'
       case PenyesuaianTuksStatus.ApprovedByDirektur:
        return 'green'
       case PenyesuaianTuksStatus.ReturnedByDirektur:
        return 'purple'
       case PenyesuaianTuksStatus.ApprovedByKabagHukum:
        return 'green'
       case PenyesuaianTuksStatus.ReturnedByKabagHukum:
        return 'purple'
       case PenyesuaianTuksStatus.BillingGenerated:
        return 'orange'
       case PenyesuaianTuksStatus.InvoiceGenerated:
        return 'cyan'
       case PenyesuaianTuksStatus.Finished:
        return 'darkgreen'
      case PenyesuaianTuksStatus.Revised:
        return 'magenta';
      case PenyesuaianTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
