import { Pipe, PipeTransform } from "@angular/core";
import { PengoperasianTersusStatus } from "@app/core/models/gen/pengoperasianTersusStatus";

@Pipe({
  name: 'pengoperasianTersusStatusColor',
  pure: true
})
export class PengoperasianTersusStatusColorPipe implements PipeTransform {
  transform(item: PengoperasianTersusStatus): string {
    switch (item) {
      case PengoperasianTersusStatus.Submitted:
        return 'blue';
      case PengoperasianTersusStatus.ApprovedByEvaluator:
        return 'green';
      case PengoperasianTersusStatus.ApprovedByCoordinator:
        return 'green';
      case PengoperasianTersusStatus.ReturnedByCoordinator:
        return 'purple';
      case PengoperasianTersusStatus.ApprovedByKasubdit:
        return 'green';
      case PengoperasianTersusStatus.ReturnedByKasubdit:
        return 'purple'
       case PengoperasianTersusStatus.ApprovedByDirektur:
        return 'green'
       case PengoperasianTersusStatus.ReturnedByDirektur:
        return 'purple'
       case PengoperasianTersusStatus.ApprovedByKabagHukum:
        return 'green'
       case PengoperasianTersusStatus.ReturnedByKabagHukum:
        return 'purple'
       case PengoperasianTersusStatus.Finished:
        return 'darkgreen'
      case PengoperasianTersusStatus.Revised:
        return 'magenta';
      case PengoperasianTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
