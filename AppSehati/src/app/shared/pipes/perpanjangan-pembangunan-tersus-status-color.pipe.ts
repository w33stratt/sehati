import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPembangunanTersusStatus } from "@app/core/models/gen/perpanjanganPembangunanTersusStatus";

@Pipe({
  name: 'perpanjanganPembangunanTersusStatusColor',
  pure: true
})
export class PerpanjanganPembangunanTersusStatusColorPipe implements PipeTransform {
  transform(item: PerpanjanganPembangunanTersusStatus): string {
    switch (item) {
      case PerpanjanganPembangunanTersusStatus.Submitted:
        return 'blue';
      case PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PerpanjanganPembangunanTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PerpanjanganPembangunanTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PerpanjanganPembangunanTersusStatus.ReturnedByKasubdit:
        return 'purple'
      case PerpanjanganPembangunanTersusStatus.ApprovedByDirektur:
        return 'green'
      case PerpanjanganPembangunanTersusStatus.ReturnedByDirektur:
        return 'purple'
      case PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum:
        return 'green'
      case PerpanjanganPembangunanTersusStatus.ReturnedByKabagHukum:
        return 'purple'
      case PerpanjanganPembangunanTersusStatus.ApprovedBySesdit:
        return 'green'
      case PerpanjanganPembangunanTersusStatus.ReturnedBySesdit:
        return 'purple'
      case PerpanjanganPembangunanTersusStatus.ApprovedByDirjen:
        return 'green'
      case PerpanjanganPembangunanTersusStatus.BillingGenerated:
        return 'orange'
      case PerpanjanganPembangunanTersusStatus.InvoiceGenerated:
        return 'cyan'
      case PerpanjanganPembangunanTersusStatus.Finished:
        return 'darkgreen';
      case PerpanjanganPembangunanTersusStatus.Revised:
        return 'magenta';
      case PerpanjanganPembangunanTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
