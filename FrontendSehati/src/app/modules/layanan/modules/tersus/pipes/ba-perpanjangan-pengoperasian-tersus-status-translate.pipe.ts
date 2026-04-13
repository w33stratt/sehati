import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengoperasianTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengoperasianTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengoperasianTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
