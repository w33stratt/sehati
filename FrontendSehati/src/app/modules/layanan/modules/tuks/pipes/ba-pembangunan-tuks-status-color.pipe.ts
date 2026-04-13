import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPembangunanTuksStatus } from "@app/core/models/gen/beritaAcaraPembangunanTuksStatus";

@Pipe({
  name: 'beritaAcaraPembangunanTuksStatusColor',
  pure: true
})
export class BeritaAcaraPembangunanTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPembangunanTuksStatus): string {
    switch (item) {
      case BeritaAcaraPembangunanTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPembangunanTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPembangunanTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPembangunanTuksStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPembangunanTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPembangunanTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPembangunanTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
