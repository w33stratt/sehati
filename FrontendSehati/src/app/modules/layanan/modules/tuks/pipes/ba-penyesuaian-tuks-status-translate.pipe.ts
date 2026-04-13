import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPenyesuaianTuksStatus } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksStatus";

@Pipe({
  name: 'beritaAcaraPenyesuaianTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPenyesuaianTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPenyesuaianTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPenyesuaianTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPenyesuaianTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPenyesuaianTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPenyesuaianTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
