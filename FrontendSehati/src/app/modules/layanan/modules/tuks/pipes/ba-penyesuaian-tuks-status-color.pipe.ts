import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPenyesuaianTuksStatus } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksStatus";

@Pipe({
  name: 'beritaAcaraPenyesuaianTuksStatusColor',
  pure: true
})
export class BeritaAcaraPenyesuaianTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPenyesuaianTuksStatus): string {
    switch (item) {
      case BeritaAcaraPenyesuaianTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPenyesuaianTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPenyesuaianTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPenyesuaianTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
