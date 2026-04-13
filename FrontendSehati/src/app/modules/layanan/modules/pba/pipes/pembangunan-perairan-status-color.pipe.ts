import { Pipe, PipeTransform } from '@angular/core';
import { PembangunanInstalasiPerairanStatus } from '@app/core/models/gen/pembangunanInstalasiPerairanStatus';

@Pipe({
  name: 'pembangunanPerairanStatusColor',
  pure: true,
})
export class PembangunanPerairanStatusColorPipe implements PipeTransform {
  transform(item: PembangunanInstalasiPerairanStatus): string {
    if (item === null) {
      return 'default';
    } else if (PembangunanInstalasiPerairanStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        PembangunanInstalasiPerairanStatus.Rejected,
        PembangunanInstalasiPerairanStatus.ReturnedByCoordinator,
        PembangunanInstalasiPerairanStatus.ReturnedByDirektur,
        PembangunanInstalasiPerairanStatus.ReturnedByDirjen,
        PembangunanInstalasiPerairanStatus.ReturnedByEvaluator,
        PembangunanInstalasiPerairanStatus.ReturnedByKabagHukum,
        PembangunanInstalasiPerairanStatus.ReturnedByKasubdit,
        PembangunanInstalasiPerairanStatus.ReturnedBySesdit,
      ].some((it: PembangunanInstalasiPerairanStatus) => it === item)
    ) {
      return 'darkred';
    } else if (PembangunanInstalasiPerairanStatus.Finished === item) {
      return 'darkgreen';
    } else if (PembangunanInstalasiPerairanStatus.Revised === item) {
      return 'magenta';
    }

    return 'green';
  }
}
