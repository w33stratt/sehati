import { Pipe, PipeTransform } from '@angular/core';
import { KerjaKerukReklamasiStatus } from '@app/core/models/gen/kerjaKerukReklamasiStatus';

@Pipe({
  name: 'kerjaKerukDanReklamasiStatusColor',
  pure: true,
})
export class KerjaKerukDanReklamasiStatusColorPipe implements PipeTransform {
  transform(item: KerjaKerukReklamasiStatus): string {
    if (item === null) {
      return 'default';
    } else if (KerjaKerukReklamasiStatus.Submitted === item) {
      return 'blue';
    } else if (
      [
        KerjaKerukReklamasiStatus.Rejected,
        KerjaKerukReklamasiStatus.ReturnedByCoordinator,
        KerjaKerukReklamasiStatus.ReturnedByDirektur,
        KerjaKerukReklamasiStatus.ReturnedByDirjen,
        KerjaKerukReklamasiStatus.ReturnedByEvaluator,
        KerjaKerukReklamasiStatus.ReturnedByKabagHukum,
        KerjaKerukReklamasiStatus.ReturnedByKasubdit,
        KerjaKerukReklamasiStatus.ReturnedBySesdit,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedByCoordinator,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedByDirektur,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedByDirjen,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedByEvaluator,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedByKabagHukum,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedByKasubdit,
        KerjaKerukReklamasiStatus.PerpanjanganReturnedBySesdit,
      ].some((it: KerjaKerukReklamasiStatus) => it === item)
    ) {
      return 'darkred';
    } else if (KerjaKerukReklamasiStatus.Finished === item) {
      return 'darkgreen';
    } else if (KerjaKerukReklamasiStatus.Revised === item) {
      return 'magenta';
    } else if (
      [
        KerjaKerukReklamasiStatus.AuditDateAssigned,
        KerjaKerukReklamasiStatus.PerpanjanganAuditDateAssigned,
      ].some((it: KerjaKerukReklamasiStatus) => it === item)
    ) {
      return 'orange';
    }

    return 'green';
  }
}
