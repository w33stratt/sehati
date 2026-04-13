import { Pipe, PipeTransform } from '@angular/core';
import { PemanfaatanGarisPantaiStatus } from '@app/core/models/gen/pemanfaatanGarisPantaiStatus';

@Pipe({
  name: 'pemanfaatanGarisPantaiStatusTranslate',
  pure: true,
})
export class PemanfaatanGarisPantaiStatusTranslatePipe
  implements PipeTransform {
  transform(item: PemanfaatanGarisPantaiStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case PemanfaatanGarisPantaiStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority:
        translate = 'Diverifikasi oleh Otoritas Pelabuhan';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum:
        translate = 'Disetujui oleh Kabag Hukum';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan oleh Kabag Hukum';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedBySesdit:
        translate = 'Disetujui oleh Sesdit';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedBySesdit:
        translate = 'Dikembalikan oleh Sesdit';
        break;
      case PemanfaatanGarisPantaiStatus.ApprovedByDirjen:
        translate = 'Disetujui oleh Dirjen';
        break;
      case PemanfaatanGarisPantaiStatus.ReturnedByDirjen:
        translate = 'Dikembalikan oleh Dirjen';
        break;
      case PemanfaatanGarisPantaiStatus.Finished:
        translate = 'Selesai';
        break;
      case PemanfaatanGarisPantaiStatus.Revised:
        translate = 'Revisi';
        break;
      case PemanfaatanGarisPantaiStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
