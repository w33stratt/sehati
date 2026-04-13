import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengembanganTuksStatus } from "@app/core/models/gen/perpanjanganPengembanganTuksStatus";

@Pipe({
  name: 'perpanjanganPengembanganTuksStatusColor',
  pure: true
})
export class PerpanjanganPengembanganTuksStatusColorPipe implements PipeTransform {
  transform(item: PerpanjanganPengembanganTuksStatus): string {
    switch (item) {
      case PerpanjanganPengembanganTuksStatus.Submitted:
        return 'blue';
      case PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PerpanjanganPengembanganTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PerpanjanganPengembanganTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PerpanjanganPengembanganTuksStatus.ReturnedByKasubdit:
        return 'purple'
      case PerpanjanganPengembanganTuksStatus.ApprovedByDirektur:
        return 'green'
      case PerpanjanganPengembanganTuksStatus.ReturnedByDirektur:
        return 'purple'
      case PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum:
        return 'green'
      case PerpanjanganPengembanganTuksStatus.ReturnedByKabagHukum:
        return 'purple'
      case PerpanjanganPengembanganTuksStatus.ApprovedBySesdit:
        return 'green'
      case PerpanjanganPengembanganTuksStatus.ReturnedBySesdit:
        return 'purple'
      case PerpanjanganPengembanganTuksStatus.ApprovedByDirjen:
        return 'green'
      case PerpanjanganPengembanganTuksStatus.BillingGenerated:
        return 'orange'
      case PerpanjanganPengembanganTuksStatus.InvoiceGenerated:
        return 'cyan'
      case PerpanjanganPengembanganTuksStatus.Finished:
        return 'darkgreen';
      case PerpanjanganPengembanganTuksStatus.Revised:
        return 'magenta';
      case PerpanjanganPengembanganTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
