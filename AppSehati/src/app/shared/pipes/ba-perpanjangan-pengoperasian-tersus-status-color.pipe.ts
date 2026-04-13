import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengoperasianTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengoperasianTersusStatusColor',
  pure: true
})
export class BeritaAcaraPerpanjanganPengoperasianTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengoperasianTersusStatus): string {
    switch (item) {
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
