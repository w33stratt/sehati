import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPembangunanTuksStatus } from "@app/core/models/gen/beritaAcaraPembangunanTuksStatus";

@Pipe({
  name: 'beritaAcaraPembangunanTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPembangunanTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPembangunanTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPembangunanTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPembangunanTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPembangunanTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPembangunanTuksStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPembangunanTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPembangunanTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPembangunanTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
