import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengoperasianTuksStatusColor',
  pure: true
})
export class BeritaAcaraPerpanjanganPengoperasianTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengoperasianTuksStatus): string {
    switch (item) {
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
