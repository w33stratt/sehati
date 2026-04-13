import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPembangunanTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPembangunanTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPembangunanTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPerpanjanganPembangunanTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
