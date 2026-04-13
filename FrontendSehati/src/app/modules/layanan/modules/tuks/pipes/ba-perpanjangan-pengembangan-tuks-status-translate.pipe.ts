import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengembanganTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengembanganTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengembanganTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPerpanjanganPengembanganTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
