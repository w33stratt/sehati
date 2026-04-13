import { Pipe, PipeTransform } from "@angular/core";
import { PengoperasianTuksStatus } from "@app/core/models/gen/pengoperasianTuksStatus";

@Pipe({
  name: 'pengoperasianTuksStatusColor',
  pure: true
})
export class PengoperasianTuksStatusColorPipe implements PipeTransform {
  transform(item: PengoperasianTuksStatus): string {
    switch (item) {
      case PengoperasianTuksStatus.Submitted:
        return 'blue';
      case PengoperasianTuksStatus.ApprovedByEvaluator:
        return 'green';
      case PengoperasianTuksStatus.ApprovedByCoordinator:
        return 'green';
      case PengoperasianTuksStatus.ReturnedByCoordinator:
        return 'purple';
      case PengoperasianTuksStatus.ApprovedByKasubdit:
        return 'green';
      case PengoperasianTuksStatus.ReturnedByKasubdit:
        return 'purple'
       case PengoperasianTuksStatus.ApprovedByDirektur:
        return 'green'
       case PengoperasianTuksStatus.ReturnedByDirektur:
        return 'purple'
       case PengoperasianTuksStatus.ApprovedByKabagHukum:
        return 'green'
       case PengoperasianTuksStatus.ReturnedByKabagHukum:
        return 'purple'
       case PengoperasianTuksStatus.Finished:
        return 'darkgreen'
      case PengoperasianTuksStatus.Revised:
        return 'magenta';
      case PengoperasianTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
