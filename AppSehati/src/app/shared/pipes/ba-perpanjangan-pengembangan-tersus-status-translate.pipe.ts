import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusStatus";

@Pipe({
  name: 'beritaAcaraPerpanjanganPengembanganTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPerpanjanganPengembanganTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPerpanjanganPengembanganTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
