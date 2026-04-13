import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengoperasianTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengoperasianTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPerpanjanganPengoperasianTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
