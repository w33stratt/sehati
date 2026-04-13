import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPembangunanTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPembangunanTersusStatusColor',
  pure: true
})
export class BeritaAcaraPerpanjanganPembangunanTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPembangunanTersusStatus): string {
    switch (item) {
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
