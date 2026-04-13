import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengoperasianTersusStatus } from "@app/core/models/gen/perpanjanganPengoperasianTersusStatus";

@Pipe({
  name: 'perpanjanganPengoperasianTersusStatusColor',
  pure: true
})
export class PerpanjanganPengoperasianTersusStatusColorPipe implements PipeTransform {
  transform(item: PerpanjanganPengoperasianTersusStatus): string {
    switch (item) {
      case PerpanjanganPengoperasianTersusStatus.Submitted:
        return 'blue';
      case PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PerpanjanganPengoperasianTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PerpanjanganPengoperasianTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PerpanjanganPengoperasianTersusStatus.ReturnedByKasubdit:
        return 'purple'
       case PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur:
        return 'green'
       case PerpanjanganPengoperasianTersusStatus.ReturnedByDirektur:
        return 'purple'
       case PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum:
        return 'green'
       case PerpanjanganPengoperasianTersusStatus.ReturnedByKabagHukum:
        return 'purple'   
       case PerpanjanganPengoperasianTersusStatus.BillingGenerated:
        return 'orange'
       case PerpanjanganPengoperasianTersusStatus.InvoiceGenerated:
        return 'cyan'
       case PerpanjanganPengoperasianTersusStatus.Finished:
        return 'darkgreen'
      case PerpanjanganPengoperasianTersusStatus.Revised:
        return 'magenta';
      case PerpanjanganPengoperasianTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
