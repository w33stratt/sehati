import { Pipe, PipeTransform } from "@angular/core";
import { PengembanganTersusStatus } from "@app/core/models/gen/pengembanganTersusStatus";

@Pipe({
  name: 'pengembanganTersusStatusColor',
  pure: true
})
export class PengembanganTersusStatusColorPipe implements PipeTransform {
  transform(item: PengembanganTersusStatus): string {
    switch (item) {
      case PengembanganTersusStatus.Submitted:
        return 'blue';
      case PengembanganTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PengembanganTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PengembanganTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PengembanganTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PengembanganTersusStatus.ReturnedByKasubdit:
        return 'purple'
       case PengembanganTersusStatus.ApprovedByDirektur:
        return 'green'
       case PengembanganTersusStatus.ReturnedByDirektur:
        return 'purple'
       case PengembanganTersusStatus.ApprovedByKabagHukum:
        return 'green'
       case PengembanganTersusStatus.ReturnedByKabagHukum:
        return 'purple'
       case PengembanganTersusStatus.ApprovedBySesdit:
        return 'green'
       case PengembanganTersusStatus.ReturnedBySesdit:
        return 'purple'
       case PengembanganTersusStatus.ApprovedByDirjen:
        return 'green'
       case PengembanganTersusStatus.BillingGenerated:
        return 'orange'
       case PengembanganTersusStatus.InvoiceGenerated:
        return 'cyan'
       case PengembanganTersusStatus.Finished:
        return 'darkgreen';
      case PengembanganTersusStatus.Revised:
        return 'magenta';
      case PengembanganTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
