import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPembangunanTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPembangunanTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPembangunanTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPerpanjanganPembangunanTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
