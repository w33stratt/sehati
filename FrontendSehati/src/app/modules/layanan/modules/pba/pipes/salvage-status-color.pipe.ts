import { Pipe, PipeTransform } from '@angular/core';
import { SalvageStatus } from '@app/core/models/gen/salvageStatus';

@Pipe({
  name: 'salvageStatusColor',
  pure: true,
})
export class SalvageStatusColorPipe implements PipeTransform {
  transform(item: SalvageStatus): string {
    if (item === null) {
      return 'default';
    } else if (SalvageStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        SalvageStatus.Rejected,
        SalvageStatus.ReturnedByCoordinator,
        SalvageStatus.ReturnedByDirektur,
        SalvageStatus.ReturnedByEvaluator,
        SalvageStatus.ReturnedByKasubdit,
      ].some((it: SalvageStatus) => it === item)
    ) {
      return 'darkred';
    } else if (SalvageStatus.Finished === item) {
      return 'darkgreen';
    } else if (SalvageStatus.Revised === item) {
      return 'magenta';
    }

    return 'green';
  }
}
