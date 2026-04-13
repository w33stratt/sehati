import { Pipe, PipeTransform } from '@angular/core';
import { PembongkaranInstalasiPerairanStatus } from '@app/core/models/gen/pembongkaranInstalasiPerairanStatus';

@Pipe({
  name: 'pembongkaranInstalasiPerairanStatusColor',
  pure: true,
})
export class PembongkaranInstalasiPerairanStatusColorPipe implements PipeTransform {
  transform(item: PembongkaranInstalasiPerairanStatus): string {
    if (item === null) {
      return 'default';
    } else if (PembongkaranInstalasiPerairanStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        PembongkaranInstalasiPerairanStatus.Rejected,
        PembongkaranInstalasiPerairanStatus.ReturnedByCoordinator,
        PembongkaranInstalasiPerairanStatus.ReturnedByDirektur,
        PembongkaranInstalasiPerairanStatus.ReturnedByDirjen,
        PembongkaranInstalasiPerairanStatus.ReturnedByEvaluator,
        PembongkaranInstalasiPerairanStatus.ReturnedByKabagHukum,
        PembongkaranInstalasiPerairanStatus.ReturnedByKasubdit,
        PembongkaranInstalasiPerairanStatus.ReturnedBySesdit,
      ].some((it: PembongkaranInstalasiPerairanStatus) => it === item)
    ) {
      return 'darkred';
    } else if (PembongkaranInstalasiPerairanStatus.Finished === item) {
      return 'darkgreen';
    } else if (PembongkaranInstalasiPerairanStatus.Revised === item) {
      return 'magenta';
    }

    return 'green';
  }
}
