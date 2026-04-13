import { Pipe, PipeTransform } from "@angular/core";
import { PembongkaranInstalasiPerairanStatus } from "@app/core/models/gen/pembongkaranInstalasiPerairanStatus";

@Pipe({
  name: 'translatePembongkaranInstalasiPerairanStatus',
  pure: true
})
export class TranslatePembongkaranInstalasiPerairanStatusPipe implements PipeTransform {
  transform(item: PembongkaranInstalasiPerairanStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PembongkaranInstalasiPerairanStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PembongkaranInstalasiPerairanStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PembongkaranInstalasiPerairanStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PembongkaranInstalasiPerairanStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case PembongkaranInstalasiPerairanStatus.Finished:
        translate = 'Selesai';
        break;
      case PembongkaranInstalasiPerairanStatus.Revised:
        translate = 'Revisi';
        break;
      case PembongkaranInstalasiPerairanStatus.Rejected:
        translate = 'Ditolak';
        break;
      case PembongkaranInstalasiPerairanStatus.ReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
