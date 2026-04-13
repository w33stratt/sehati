import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/perpanjanganPengoperasianTuksStatus";

@Pipe({
  name: 'perpanjanganPengoperasianTuksStatusColor',
  pure: true
})
export class PerpanjanganPengoperasianTuksStatusColorPipe implements PipeTransform {
  transform(item: PerpanjanganPengoperasianTuksStatus): string {
    switch (item) {
      case PerpanjanganPengoperasianTuksStatus.Submitted:
        return 'blue';
      case PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PerpanjanganPengoperasianTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PerpanjanganPengoperasianTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PerpanjanganPengoperasianTuksStatus.ReturnedByKasubdit:
        return 'purple'
       case PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur:
        return 'green'
       case PerpanjanganPengoperasianTuksStatus.ReturnedByDirektur:
        return 'purple'
       case PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum:
        return 'green'
       case PerpanjanganPengoperasianTuksStatus.ReturnedByKabagHukum:
        return 'purple'   
       case PerpanjanganPengoperasianTuksStatus.BillingGenerated:
        return 'orange'
       case PerpanjanganPengoperasianTuksStatus.InvoiceGenerated:
        return 'cyan'
       case PerpanjanganPengoperasianTuksStatus.Finished:
        return 'darkgreen'
      case PerpanjanganPengoperasianTuksStatus.Revised:
        return 'magenta';
      case PerpanjanganPengoperasianTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
