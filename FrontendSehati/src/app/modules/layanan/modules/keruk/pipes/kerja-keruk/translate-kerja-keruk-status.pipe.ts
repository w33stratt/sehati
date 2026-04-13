import { Pipe, PipeTransform } from '@angular/core';
import { KerjaKerukStatus } from '@app/core/models/gen/kerjaKerukStatus';

@Pipe({
  name: 'translateKerjaKerukStatus',
  pure: true,
})
export class TranslateKerjaKerukStatusPipe implements PipeTransform {
  transform(item: KerjaKerukStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case KerjaKerukStatus.Submitted:
        translate = 'Diajukan';
        break;
      case KerjaKerukStatus.AuditDateAssigned:
      case KerjaKerukStatus.PerpanjanganAuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case KerjaKerukStatus.ApprovedByEvaluator:
      case KerjaKerukStatus.PerpanjanganApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case KerjaKerukStatus.ApprovedByCoordinator:
      case KerjaKerukStatus.PerpanjanganApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case KerjaKerukStatus.ReturnedByCoordinator:
      case KerjaKerukStatus.PerpanjanganReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case KerjaKerukStatus.ApprovedByKasubdit:
      case KerjaKerukStatus.PerpanjanganApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case KerjaKerukStatus.ReturnedByKasubdit:
      case KerjaKerukStatus.PerpanjanganReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case KerjaKerukStatus.ApprovedByDirektur:
      case KerjaKerukStatus.PerpanjanganApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case KerjaKerukStatus.ReturnedByDirektur:
      case KerjaKerukStatus.PerpanjanganReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case KerjaKerukStatus.ApprovedByKabagHukum:
      case KerjaKerukStatus.PerpanjanganApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case KerjaKerukStatus.ReturnedByKabagHukum:
      case KerjaKerukStatus.PerpanjanganReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case KerjaKerukStatus.ApprovedBySesdit:
      case KerjaKerukStatus.PerpanjanganApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case KerjaKerukStatus.ReturnedBySesdit:
      case KerjaKerukStatus.PerpanjanganReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case KerjaKerukStatus.ApprovedByDirjen:
      case KerjaKerukStatus.PerpanjanganApprovedByDirjen:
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
      case KerjaKerukStatus.PerpanjanganReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
