import { Pipe, PipeTransform } from "@angular/core";
import { PerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/perpanjanganPengembanganTersusStatus";

@Pipe({
  name: 'perpanjanganPengembanganTersusStatusColor',
  pure: true
})
export class PerpanjanganPengembanganTersusStatusColorPipe implements PipeTransform {
  transform(item: PerpanjanganPengembanganTersusStatus): string {
    switch (item) {
      case PerpanjanganPengembanganTersusStatus.Submitted:
        return 'blue';
      case PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PerpanjanganPengembanganTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PerpanjanganPengembanganTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PerpanjanganPengembanganTersusStatus.ReturnedByKasubdit:
        return 'purple'
      case PerpanjanganPengembanganTersusStatus.ApprovedByDirektur:
        return 'green'
      case PerpanjanganPengembanganTersusStatus.ReturnedByDirektur:
        return 'purple'
      case PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum:
        return 'green'
      case PerpanjanganPengembanganTersusStatus.ReturnedByKabagHukum:
        return 'purple'
      case PerpanjanganPengembanganTersusStatus.ApprovedBySesdit:
        return 'green'
      case PerpanjanganPengembanganTersusStatus.ReturnedBySesdit:
        return 'purple'
      case PerpanjanganPengembanganTersusStatus.ApprovedByDirjen:
        return 'green'
      case PerpanjanganPengembanganTersusStatus.BillingGenerated:
        return 'orange'
      case PerpanjanganPengembanganTersusStatus.InvoiceGenerated:
        return 'cyan'
      case PerpanjanganPengembanganTersusStatus.Finished:
        return 'darkgreen';
      case PerpanjanganPengembanganTersusStatus.Revised:
        return 'magenta';
      case PerpanjanganPengembanganTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
