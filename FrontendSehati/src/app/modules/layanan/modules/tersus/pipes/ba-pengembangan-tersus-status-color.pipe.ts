import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPengembanganTersusStatus";

@Pipe({
  name: 'beritaAcaraPengembanganTersusStatusColor',
  pure: true
})
export class BeritaAcaraPengembanganTersusStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPengembanganTersusStatus): string {
    switch (item) {
      case BeritaAcaraPengembanganTersusStatus.Submitted:
        return 'blue';
      case BeritaAcaraPengembanganTersusStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPengembanganTersusStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPengembanganTersusStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPengembanganTersusStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPengembanganTersusStatus.Revised:
        return 'magenta';
      case BeritaAcaraPengembanganTersusStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
