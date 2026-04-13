import { Pipe, PipeTransform } from "@angular/core";
import { PembangunanTersusStatus } from "@app/core/models/gen/pembangunanTersusStatus";

@Pipe({
  name: 'pembangunanTersusStatusColor',
  pure: true
})
export class PembangunanTersusStatusColorPipe implements PipeTransform {
  transform(item: PembangunanTersusStatus): string {
    switch (item) {
      case PembangunanTersusStatus.Submitted:
        return 'blue';
      case PembangunanTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PembangunanTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PembangunanTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PembangunanTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PembangunanTersusStatus.ReturnedByKasubdit:
        return 'purple'
       case PembangunanTersusStatus.ApprovedByDirektur:
        return 'green'
       case PembangunanTersusStatus.ReturnedByDirektur:
        return 'purple'
       case PembangunanTersusStatus.ApprovedByKabagHukum:
        return 'green'
       case PembangunanTersusStatus.ReturnedByKabagHukum:
        return 'purple'
       case PembangunanTersusStatus.ApprovedBySesdit:
        return 'green'
       case PembangunanTersusStatus.ReturnedBySesdit:
        return 'purple'
       case PembangunanTersusStatus.ApprovedByDirjen:
        return 'green'
       case PembangunanTersusStatus.BillingGenerated:
        return 'orange'
       case PembangunanTersusStatus.InvoiceGenerated:
        return 'cyan'
       case PembangunanTersusStatus.Finished:
        return 'darkgreen';
      case PembangunanTersusStatus.Revised:
        return 'magenta';
      case PembangunanTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
