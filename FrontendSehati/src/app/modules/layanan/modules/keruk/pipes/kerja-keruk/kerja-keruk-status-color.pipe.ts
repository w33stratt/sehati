import { Pipe, PipeTransform } from '@angular/core';
import { KerjaKerukStatus } from '@app/core/models/gen/kerjaKerukStatus';

@Pipe({
  name: 'kerjaKerukStatusColor',
  pure: true,
})
export class KerjaKerukStatusColorPipe implements PipeTransform {
  transform(item: KerjaKerukStatus): string {
    if (item === null) {
      return 'default';
    } else if (KerjaKerukStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        KerjaKerukStatus.Rejected,
        KerjaKerukStatus.ReturnedByCoordinator,
        KerjaKerukStatus.ReturnedByDirektur,
        KerjaKerukStatus.ReturnedByDirjen,
        KerjaKerukStatus.ReturnedByEvaluator,
        KerjaKerukStatus.ReturnedByKabagHukum,
        KerjaKerukStatus.ReturnedByKasubdit,
        KerjaKerukStatus.ReturnedBySesdit,
        KerjaKerukStatus.PerpanjanganReturnedByCoordinator,
        KerjaKerukStatus.PerpanjanganReturnedByDirektur,
        KerjaKerukStatus.PerpanjanganReturnedByDirjen,
        KerjaKerukStatus.PerpanjanganReturnedByEvaluator,
        KerjaKerukStatus.PerpanjanganReturnedByKabagHukum,
        KerjaKerukStatus.PerpanjanganReturnedByKasubdit,
        KerjaKerukStatus.PerpanjanganReturnedBySesdit,
      ].some((it: KerjaKerukStatus) => it === item)
    ) {
      return 'darkred';
    } else if (KerjaKerukStatus.Finished === item) {
      return 'darkgreen';
    } else if (KerjaKerukStatus.Revised === item) {
      return 'magenta';
    } else if (
      [KerjaKerukStatus.AuditDateAssigned, KerjaKerukStatus.PerpanjanganAuditDateAssigned].some(
        (it: KerjaKerukStatus) => it === item,
      )
    ) {
      return 'orange';
    }

    return 'green';
  }
}
