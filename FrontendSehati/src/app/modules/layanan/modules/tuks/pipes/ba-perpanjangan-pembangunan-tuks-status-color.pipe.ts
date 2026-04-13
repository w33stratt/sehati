import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPembangunanTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPembangunanTuksStatusColor',
  pure: true
})
export class BeritaAcaraPerpanjanganPembangunanTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPembangunanTuksStatus): string {
    switch (item) {
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
