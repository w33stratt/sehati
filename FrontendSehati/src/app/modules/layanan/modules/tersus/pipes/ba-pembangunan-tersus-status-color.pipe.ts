import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPembangunanTersusStatus } from "@app/core/models/gen/beritaAcaraPembangunanTersusStatus";

@Pipe({
  name: 'beritaAcaraPembangunanTersusStatusColor',
  pure: true
})
export class BeritaAcaraPembangunanTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPembangunanTersusStatus): string {
    switch (item) {
      case BeritaAcaraPembangunanTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPembangunanTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPembangunanTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPembangunanTersusStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPembangunanTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPembangunanTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPembangunanTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
