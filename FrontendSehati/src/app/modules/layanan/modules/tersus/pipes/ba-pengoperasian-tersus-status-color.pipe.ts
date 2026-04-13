import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengoperasianTersusStatus } from "@app/core/models/gen/beritaAcaraPengoperasianTersusStatus";

@Pipe({
  name: 'beritaAcaraPengoperasianTersusStatusColor',
  pure: true
})
export class BeritaAcaraPengoperasianTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPengoperasianTersusStatus): string {
    switch (item) {
      case BeritaAcaraPengoperasianTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPengoperasianTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPengoperasianTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPengoperasianTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPengoperasianTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPengoperasianTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
