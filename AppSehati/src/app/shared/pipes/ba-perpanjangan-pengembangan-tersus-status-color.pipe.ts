import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengembanganTersusStatusColor',
  pure: true
})
export class BeritaAcaraPerpanjanganPengembanganTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengembanganTersusStatus): string {
    switch (item) {
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
