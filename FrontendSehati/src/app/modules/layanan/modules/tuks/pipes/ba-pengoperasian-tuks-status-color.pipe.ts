import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengoperasianTuksStatus } from "@app/core/models/gen/beritaAcaraPengoperasianTuksStatus";

@Pipe({
  name: 'beritaAcaraPengoperasianTuksStatusColor',
  pure: true
})
export class BeritaAcaraPengoperasianTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPengoperasianTuksStatus): string {
    switch (item) {
      case BeritaAcaraPengoperasianTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPengoperasianTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPengoperasianTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPengoperasianTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
