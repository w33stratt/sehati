import { Pipe, PipeTransform } from "@angular/core";
import { PengoperasianTuksStatus } from "@app/core/models/gen/pengoperasianTuksStatus";

@Pipe({
  name: 'pengoperasianTuksStatusTranslate',
  pure: true
})
export class PengoperasianTuksStatusTranslatePipe implements PipeTransform {
  transform(item: PengoperasianTuksStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PengoperasianTuksStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PengoperasianTuksStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case PengoperasianTuksStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case PengoperasianTuksStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case PengoperasianTuksStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case PengoperasianTuksStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case PengoperasianTuksStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PengoperasianTuksStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PengoperasianTuksStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case PengoperasianTuksStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case PengoperasianTuksStatus.Finished:
        translate = 'Selesai';
        break;
      case PengoperasianTuksStatus.Revised:
        translate = 'Revisi';
        break;
      case PengoperasianTuksStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
