import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengembanganTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengembanganTuksStatusColor',
  pure: true
})
export class BeritaAcaraPerpanjanganPengembanganTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengembanganTuksStatus): string {
    switch (item) {
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
