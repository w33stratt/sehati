import { Pipe, PipeTransform } from "@angular/core";
import { PemanfaatanInstalasiPerairanStatus } from "@app/core/models/gen/pemanfaatanInstalasiPerairanStatus";

@Pipe({
  name: 'translatePemanfaatanPerairanStatus',
  pure: true
})
export class TranslatePemanfaatanPerairanStatusPipe implements PipeTransform {
  transform(item: PemanfaatanInstalasiPerairanStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PemanfaatanInstalasiPerairanStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PemanfaatanInstalasiPerairanStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PemanfaatanInstalasiPerairanStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PemanfaatanInstalasiPerairanStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case PemanfaatanInstalasiPerairanStatus.Finished:
        translate = 'Selesai';
        break;
      case PemanfaatanInstalasiPerairanStatus.Revised:
        translate = 'Revisi';
        break;
      case PemanfaatanInstalasiPerairanStatus.Rejected:
        translate = 'Ditolak';
        break;
      case PemanfaatanInstalasiPerairanStatus.ReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
