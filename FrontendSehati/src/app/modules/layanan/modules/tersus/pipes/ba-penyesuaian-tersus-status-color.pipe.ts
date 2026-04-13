import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPenyesuaianTersusStatus } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusStatus";

@Pipe({
  name: 'beritaAcaraPenyesuaianTersusStatusColor',
  pure: true
})
export class BeritaAcaraPenyesuaianTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPenyesuaianTersusStatus): string {
    switch (item) {
      case BeritaAcaraPenyesuaianTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPenyesuaianTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPenyesuaianTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPenyesuaianTersusStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPenyesuaianTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPenyesuaianTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPenyesuaianTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
