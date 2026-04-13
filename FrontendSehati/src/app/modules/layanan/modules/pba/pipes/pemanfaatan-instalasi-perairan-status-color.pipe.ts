import { Pipe, PipeTransform } from '@angular/core';
import { PemanfaatanInstalasiPerairanStatus } from '@app/core/models/gen/pemanfaatanInstalasiPerairanStatus';

@Pipe({
  name: 'pemanfaatanPerairanStatusColor',
  pure: true,
})
export class PemanfaatanPerairanStatusColorPipe implements PipeTransform {
  transform(item: PemanfaatanInstalasiPerairanStatus): string {
    if (item === null) {
      return 'default';
    } else if (PemanfaatanInstalasiPerairanStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        PemanfaatanInstalasiPerairanStatus.Rejected,
        PemanfaatanInstalasiPerairanStatus.ReturnedByCoordinator,
        PemanfaatanInstalasiPerairanStatus.ReturnedByDirektur,
        PemanfaatanInstalasiPerairanStatus.ReturnedByDirjen,
        PemanfaatanInstalasiPerairanStatus.ReturnedByEvaluator,
        PemanfaatanInstalasiPerairanStatus.ReturnedByKabagHukum,
        PemanfaatanInstalasiPerairanStatus.ReturnedByKasubdit,
        PemanfaatanInstalasiPerairanStatus.ReturnedBySesdit,
      ].some((it: PemanfaatanInstalasiPerairanStatus) => it === item)
    ) {
      return 'darkred';
    } else if (PemanfaatanInstalasiPerairanStatus.Finished === item) {
      return 'darkgreen';
    } else if (PemanfaatanInstalasiPerairanStatus.Revised === item) {
      return 'magenta';
    }

    return 'green';
  }
}
