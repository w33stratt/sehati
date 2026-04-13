import { Pipe, PipeTransform } from "@angular/core";
import { PembangunanTuksStatus } from "@app/core/models/gen/pembangunanTuksStatus";

@Pipe({
  name: 'pembangunanTuksStatusColor',
  pure: true
})
export class PembangunanTuksStatusColorPipe implements PipeTransform {
  transform(item: PembangunanTuksStatus): string {
    switch (item) {
      case PembangunanTuksStatus.Submitted:
        return 'blue';
      case PembangunanTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PembangunanTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PembangunanTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PembangunanTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PembangunanTuksStatus.ReturnedByKasubdit:
        return 'purple'
       case PembangunanTuksStatus.ApprovedByDirektur:
        return 'green'
       case PembangunanTuksStatus.ReturnedByDirektur:
        return 'purple'
       case PembangunanTuksStatus.ApprovedByKabagHukum:
        return 'green'
       case PembangunanTuksStatus.ReturnedByKabagHukum:
        return 'purple'
       case PembangunanTuksStatus.ApprovedBySesdit:
        return 'green'
       case PembangunanTuksStatus.ReturnedBySesdit:
        return 'purple'
       case PembangunanTuksStatus.ApprovedByDirjen:
        return 'green'
       case PembangunanTuksStatus.BillingGenerated:
        return 'orange'
       case PembangunanTuksStatus.InvoiceGenerated:
        return 'cyan'
       case PembangunanTuksStatus.Finished:
        return 'darkgreen';
      case PembangunanTuksStatus.Revised:
        return 'magenta';
      case PembangunanTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
