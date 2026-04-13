import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPembangunanTersusStatus } from "@app/core/models/gen/beritaAcaraPembangunanTersusStatus";

@Pipe({
  name: 'beritaAcaraPembangunanTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPembangunanTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPembangunanTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPembangunanTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPembangunanTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPembangunanTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPembangunanTersusStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPembangunanTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPembangunanTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPembangunanTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
