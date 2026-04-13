import { Pipe, PipeTransform } from "@angular/core";
import { KerjaKerukStatus } from "@app/core/models/gen/kerjaKerukStatus";

@Pipe({
  name: 'translateKerjaKerukStatus',
  pure: true
})
export class TranslateKerjaKerukStatusPipe implements PipeTransform {
  transform(item: KerjaKerukStatus): string {
    if (item == null)
      return 'Draft';

    let translate = '';
    switch (item) {
      case KerjaKerukStatus.Submitted:
        translate = 'Diajukan';
        break;
      case KerjaKerukStatus.AuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case KerjaKerukStatus.ApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case KerjaKerukStatus.ApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case KerjaKerukStatus.ReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case KerjaKerukStatus.ApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case KerjaKerukStatus.ReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case KerjaKerukStatus.ApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case KerjaKerukStatus.ReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case KerjaKerukStatus.ApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case KerjaKerukStatus.ReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case KerjaKerukStatus.ApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case KerjaKerukStatus.ReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case KerjaKerukStatus.ApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case KerjaKerukStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case KerjaKerukStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case KerjaKerukStatus.Finished:
        translate = 'Selesai';
        break;
      case KerjaKerukStatus.Revised:
        translate = 'Revisi';
        break;
      case KerjaKerukStatus.Rejected:
        translate = 'Ditolak';
        break;
      case KerjaKerukStatus.ReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
