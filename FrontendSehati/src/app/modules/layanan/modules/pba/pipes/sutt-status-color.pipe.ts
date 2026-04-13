import { Pipe, PipeTransform } from '@angular/core';
import { SuttStatus } from '@app/core/models/gen/suttStatus';

@Pipe({
  name: 'suttStatusColor',
  pure: true,
})
export class SuttStatusColorPipe implements PipeTransform {
  transform(item: SuttStatus): string {
    if (item === null) {
      return 'default';
    } else if (SuttStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        SuttStatus.Rejected,
        SuttStatus.ReturnedByCoordinator,
        SuttStatus.ReturnedByDirektur,
        SuttStatus.ReturnedByDirjen,
        SuttStatus.ReturnedByEvaluator,
        SuttStatus.ReturnedByKabagHukum,
        SuttStatus.ReturnedByKasubdit,
        SuttStatus.ReturnedBySesdit,
      ].some((it: SuttStatus) => it === item)
    ) {
      return 'darkred';
    } else if (SuttStatus.Finished === item) {
      return 'darkgreen';
    } else if (SuttStatus.Revised === item) {
      return 'magenta';
    }

    return 'green';
  }
}
