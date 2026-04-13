import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPembangunanTuksStatus } from "@app/core/models/gen/perpanjanganPembangunanTuksStatus";

@Pipe({
  name: 'perpanjanganPembangunanTuksStatusColor',
  pure: true
})
export class PerpanjanganPembangunanTuksStatusColorPipe implements PipeTransform {
  transform(item: PerpanjanganPembangunanTuksStatus): string {
    switch (item) {
      case PerpanjanganPembangunanTuksStatus.Submitted:
        return 'blue';
      case PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PerpanjanganPembangunanTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PerpanjanganPembangunanTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PerpanjanganPembangunanTuksStatus.ReturnedByKasubdit:
        return 'purple'
      case PerpanjanganPembangunanTuksStatus.ApprovedByDirektur:
        return 'green'
      case PerpanjanganPembangunanTuksStatus.ReturnedByDirektur:
        return 'purple'
      case PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum:
        return 'green'
      case PerpanjanganPembangunanTuksStatus.ReturnedByKabagHukum:
        return 'purple'
      case PerpanjanganPembangunanTuksStatus.ApprovedBySesdit:
        return 'green'
      case PerpanjanganPembangunanTuksStatus.ReturnedBySesdit:
        return 'purple'
      case PerpanjanganPembangunanTuksStatus.ApprovedByDirjen:
        return 'green'
      case PerpanjanganPembangunanTuksStatus.BillingGenerated:
        return 'orange'
      case PerpanjanganPembangunanTuksStatus.InvoiceGenerated:
        return 'cyan'
      case PerpanjanganPembangunanTuksStatus.Finished:
        return 'darkgreen';
      case PerpanjanganPembangunanTuksStatus.Revised:
        return 'magenta';
      case PerpanjanganPembangunanTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
