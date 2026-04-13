import { Pipe, PipeTransform } from "@angular/core";
import { PembangunanInstalasiPerairanStatus } from "@app/core/models/gen/pembangunanInstalasiPerairanStatus";

@Pipe({
  name: 'translatePembangunanPerairanStatus',
  pure: true
})
export class TranslatePembangunanPerairanStatusPipe implements PipeTransform {
  transform(item: PembangunanInstalasiPerairanStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case PembangunanInstalasiPerairanStatus.Submitted:
        translate = 'Diajukan';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedByEvaluator:
        translate = 'Disetujui oleh Evaluator';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedByEvaluator:
        translate = 'Dikembalikan oleh Evaluator';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedByCoordinator:
        translate = 'Disetujui oleh Koordinator';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan oleh Koordinator';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedByKasubdit:
        translate = 'Disetujui oleh Kasubdit';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan oleh Kasubdit';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedByDirektur:
        translate = 'Disetujui oleh Direktur';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedByDirektur:
        translate = 'Dikembalikan oleh Direktur';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case PembangunanInstalasiPerairanStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case PembangunanInstalasiPerairanStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case PembangunanInstalasiPerairanStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case PembangunanInstalasiPerairanStatus.Finished:
        translate = 'Selesai';
        break;
      case PembangunanInstalasiPerairanStatus.Revised:
        translate = 'Revisi';
        break;
      case PembangunanInstalasiPerairanStatus.Rejected:
        translate = 'Ditolak';
        break;
      case PembangunanInstalasiPerairanStatus.ReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
