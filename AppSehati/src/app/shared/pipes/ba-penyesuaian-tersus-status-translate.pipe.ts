import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPenyesuaianTersusStatus } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusStatus";

@Pipe({
  name: 'beritaAcaraPenyesuaianTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPenyesuaianTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPenyesuaianTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPenyesuaianTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPenyesuaianTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPenyesuaianTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPenyesuaianTersusStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPenyesuaianTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPenyesuaianTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPenyesuaianTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
