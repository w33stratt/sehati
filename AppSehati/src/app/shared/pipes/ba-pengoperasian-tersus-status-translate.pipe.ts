import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengoperasianTersusStatus } from "@app/core/models/gen/beritaAcaraPengoperasianTersusStatus";

@Pipe({
  name: 'beritaAcaraPengoperasianTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPengoperasianTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPengoperasianTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPengoperasianTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPengoperasianTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPengoperasianTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPengoperasianTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPengoperasianTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPengoperasianTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
