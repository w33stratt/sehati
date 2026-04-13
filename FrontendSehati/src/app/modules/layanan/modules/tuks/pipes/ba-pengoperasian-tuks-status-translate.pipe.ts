import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengoperasianTuksStatus } from "@app/core/models/gen/beritaAcaraPengoperasianTuksStatus";

@Pipe({
  name: 'beritaAcaraPengoperasianTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPengoperasianTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPengoperasianTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPengoperasianTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPengoperasianTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPengoperasianTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPengoperasianTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
