import { Pipe, PipeTransform } from "@angular/core";
import { PengoperasianTersusStatus } from "@app/core/models/gen/pengoperasianTersusStatus";

@Pipe({
  name: 'pengoperasianTersusStatusTranslate',
  pure: true
})
export class PengoperasianTersusStatusTranslatePipe implements PipeTransform {
  transform(item: PengoperasianTersusStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PengoperasianTersusStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PengoperasianTersusStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PengoperasianTersusStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PengoperasianTersusStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PengoperasianTersusStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PengoperasianTersusStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PengoperasianTersusStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PengoperasianTersusStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PengoperasianTersusStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PengoperasianTersusStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PengoperasianTersusStatus.Finished:
        translate = 'Selesai';
        break;
      case PengoperasianTersusStatus.Revised:
        translate = 'Revisi';
        break;
      case PengoperasianTersusStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
