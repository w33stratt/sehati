import { Pipe, PipeTransform } from '@angular/core';
import { KerjaReklamasiStatus } from '@app/core/models/gen/kerjaReklamasiStatus';

@Pipe({
  name: 'kerjaReklamasiStatusColor',
  pure: true,
})
export class KerjaReklamasiStatusColorPipe implements PipeTransform {
  transform(item: KerjaReklamasiStatus): string {
    if (item === null) {
      return 'default';
    } else if (KerjaReklamasiStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        KerjaReklamasiStatus.Rejected,
        KerjaReklamasiStatus.ReturnedByCoordinator,
        KerjaReklamasiStatus.ReturnedByDirektur,
        KerjaReklamasiStatus.ReturnedByDirjen,
        KerjaReklamasiStatus.ReturnedByEvaluator,
        KerjaReklamasiStatus.ReturnedByKabagHukum,
        KerjaReklamasiStatus.ReturnedByKasubdit,
        KerjaReklamasiStatus.ReturnedBySesdit,
        KerjaReklamasiStatus.PerpanjanganReturnedByCoordinator,
        KerjaReklamasiStatus.PerpanjanganReturnedByDirektur,
        KerjaReklamasiStatus.PerpanjanganReturnedByDirjen,
        KerjaReklamasiStatus.PerpanjanganReturnedByEvaluator,
        KerjaReklamasiStatus.PerpanjanganReturnedByKabagHukum,
        KerjaReklamasiStatus.PerpanjanganReturnedByKasubdit,
        KerjaReklamasiStatus.PerpanjanganReturnedBySesdit,
      ].some((it: KerjaReklamasiStatus) => it === item)
    ) {
      return 'darkred';
    } else if (KerjaReklamasiStatus.Finished === item) {
      return 'darkgreen';
    } else if (KerjaReklamasiStatus.Revised === item) {
      return 'magenta';
    } else if (
      [
        KerjaReklamasiStatus.AuditDateAssigned,
        KerjaReklamasiStatus.PerpanjanganAuditDateAssigned,
      ].some((it: KerjaReklamasiStatus) => it === item)
    ) {
      return 'orange';
    }

    return 'green';
  }
}
