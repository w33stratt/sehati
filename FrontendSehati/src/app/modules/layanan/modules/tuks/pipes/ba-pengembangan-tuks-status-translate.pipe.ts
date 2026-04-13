import { Pipe, PipeTransform } from "@angular/core";
import { BeritaAcaraPengembanganTuksStatus } from "@app/core/models/gen/beritaAcaraPengembanganTuksStatus";

@Pipe({
  name: 'beritaAcaraPengembanganTuksStatusTranslate',
  pure: true
})
export class BeritaAcaraPengembanganTuksStatusTranslatePipe implements PipeTransform {
  transform(item: BeritaAcaraPengembanganTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case BeritaAcaraPengembanganTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case BeritaAcaraPengembanganTuksStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case BeritaAcaraPengembanganTuksStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPengembanganTuksStatus.VerifiedByNavigationDistrict:
        translate = 'Diverifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPengembanganTuksStatus.ApprovedByPortAuthority:
        translate = 'Disetujui Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPengembanganTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case BeritaAcaraPengembanganTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case BeritaAcaraPengembanganTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
