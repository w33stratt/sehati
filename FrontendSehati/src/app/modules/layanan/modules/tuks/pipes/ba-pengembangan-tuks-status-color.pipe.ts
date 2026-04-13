import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengembanganTuksStatus } from "@app/core/models/gen/beritaAcaraPengembanganTuksStatus";

@Pipe({
  name: 'beritaAcaraPengembanganTuksStatusColor',
  pure: true
})
export class BeritaAcaraPengembanganTuksStatusColorPipe implements PipeTransform {
  transform(item: BeritaAcaraPengembanganTuksStatus): string {
    switch (item) {
      case BeritaAcaraPengembanganTuksStatus.Submitted:
        return 'blue';
      case BeritaAcaraPengembanganTuksStatus.AuditDateAssigned:
        return 'orange';
      case BeritaAcaraPengembanganTuksStatus.VerifiedByPortAuthority:
        return 'green';
      case BeritaAcaraPengembanganTuksStatus.VerifiedByNavigationDistrict:
        return 'green';
      case BeritaAcaraPengembanganTuksStatus.Finished:
        return 'darkgreen';
      case BeritaAcaraPengembanganTuksStatus.Revised:
        return 'magenta';
      case BeritaAcaraPengembanganTuksStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
