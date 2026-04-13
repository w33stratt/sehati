import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPengembanganTersusStatus";

@Pipe({
  name: 'beritaAcaraPengembanganTersusStatusTranslate',
  pure: true
})
export class BeritaAcaraPengembanganTersusStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPengembanganTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPengembanganTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPengembanganTersusStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPengembanganTersusStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPengembanganTersusStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPengembanganTersusStatus.ApprovedByPortAuthority:
        translate = 'Disetujui Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPengembanganTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPengembanganTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPengembanganTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
