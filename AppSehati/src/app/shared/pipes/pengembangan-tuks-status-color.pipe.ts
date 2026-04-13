import { Pipe, PipeTransform } from "@angular/core";
import { PengembanganTuksStatus } from "@app/core/models/gen/pengembanganTuksStatus";

@Pipe({
  name: 'pengembanganTuksStatusColor',
  pure: true
})
export class PengembanganTuksStatusColorPipe implements PipeTransform {
  transform(item: PengembanganTuksStatus): string {
    switch (item) {
      case PengembanganTuksStatus.Submitted:
        return 'blue';
      case PengembanganTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PengembanganTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PengembanganTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PengembanganTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PengembanganTuksStatus.ReturnedByKasubdit:
        return 'purple'
       case PengembanganTuksStatus.ApprovedByDirektur:
        return 'green'
       case PengembanganTuksStatus.ReturnedByDirektur:
        return 'purple'
       case PengembanganTuksStatus.ApprovedByKabagHukum:
        return 'green'
       case PengembanganTuksStatus.ReturnedByKabagHukum:
        return 'purple'
       case PengembanganTuksStatus.ApprovedBySesdit:
        return 'green'
       case PengembanganTuksStatus.ReturnedBySesdit:
        return 'purple'
       case PengembanganTuksStatus.ApprovedByDirjen:
        return 'green'
       case PengembanganTuksStatus.BillingGenerated:
        return 'orange'
       case PengembanganTuksStatus.InvoiceGenerated:
        return 'cyan'
       case PengembanganTuksStatus.Finished:
        return 'darkgreen';
      case PengembanganTuksStatus.Revised:
        return 'magenta';
      case PengembanganTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
