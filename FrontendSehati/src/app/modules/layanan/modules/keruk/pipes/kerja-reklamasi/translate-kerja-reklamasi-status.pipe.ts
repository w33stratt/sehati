import { Pipe, PipeTransform } from '@angular/core';
import { KerjaReklamasiStatus } from '@app/core/models/gen/kerjaReklamasiStatus';

@Pipe({
  name: 'translateKerjaReklamasiStatus',
  pure: true,
})
export class TranslateKerjaReklamasiStatusPipe implements PipeTransform {
  transform(item: KerjaReklamasiStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case KerjaReklamasiStatus.Submitted:
        translate = 'Diajukan';
        break;
      case KerjaReklamasiStatus.AuditDateAssigned:
      case KerjaReklamasiStatus.PerpanjanganAuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case KerjaReklamasiStatus.ApprovedByEvaluator:
      case KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case KerjaReklamasiStatus.ApprovedByCoordinator:
      case KerjaReklamasiStatus.PerpanjanganApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case KerjaReklamasiStatus.ReturnedByCoordinator:
      case KerjaReklamasiStatus.PerpanjanganReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case KerjaReklamasiStatus.ApprovedByKasubdit:
      case KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case KerjaReklamasiStatus.ReturnedByKasubdit:
      case KerjaReklamasiStatus.PerpanjanganReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case KerjaReklamasiStatus.ApprovedByDirektur:
      case KerjaReklamasiStatus.PerpanjanganApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case KerjaReklamasiStatus.ReturnedByDirektur:
      case KerjaReklamasiStatus.PerpanjanganReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case KerjaReklamasiStatus.ApprovedByKabagHukum:
      case KerjaReklamasiStatus.PerpanjanganApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case KerjaReklamasiStatus.ReturnedByKabagHukum:
      case KerjaReklamasiStatus.PerpanjanganReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case KerjaReklamasiStatus.ApprovedBySesdit:
      case KerjaReklamasiStatus.PerpanjanganApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case KerjaReklamasiStatus.ReturnedBySesdit:
      case KerjaReklamasiStatus.PerpanjanganReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case KerjaReklamasiStatus.ApprovedByDirjen:
      case KerjaReklamasiStatus.PerpanjanganApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case KerjaReklamasiStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case KerjaReklamasiStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case KerjaReklamasiStatus.Finished:
        translate = 'Selesai';
        break;
      case KerjaReklamasiStatus.Revised:
        translate = 'Revisi';
        break;
      case KerjaReklamasiStatus.Rejected:
        translate = 'Ditolak';
        break;
      case KerjaReklamasiStatus.ReturnedByDirjen:
      case KerjaReklamasiStatus.PerpanjanganReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
