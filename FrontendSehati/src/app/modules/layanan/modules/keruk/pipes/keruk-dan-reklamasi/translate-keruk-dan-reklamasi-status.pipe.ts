import { Pipe, PipeTransform } from '@angular/core';
import { KerjaKerukReklamasiStatus } from '@app/core/models/gen/kerjaKerukReklamasiStatus';

@Pipe({
  name: 'translateKerukDanReklamasiStatus',
  pure: true,
})
export class TranslateKerukDanReklamasiStatusPipe implements PipeTransform {
  transform(item: KerjaKerukReklamasiStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case KerjaKerukReklamasiStatus.Submitted:
        translate = 'Diajukan';
        break;
      case KerjaKerukReklamasiStatus.AuditDateAssigned:
      case KerjaKerukReklamasiStatus.PerpanjanganAuditDateAssigned:
        translate = 'Tanggal Audit Ditentukan';
        break;
      case KerjaKerukReklamasiStatus.ApprovedByEvaluator:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator:
        translate = 'Disetujui Evaluator';
        break;
      case KerjaKerukReklamasiStatus.ApprovedByCoordinator:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedByCoordinator:
        translate = 'Disetujui Koordinator';
        break;
      case KerjaKerukReklamasiStatus.ReturnedByCoordinator:
      case KerjaKerukReklamasiStatus.PerpanjanganReturnedByCoordinator:
        translate = 'Dikembalikan Koordinator';
        break;
      case KerjaKerukReklamasiStatus.ApprovedByKasubdit:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit:
        translate = 'Disetujui Kasubdit';
        break;
      case KerjaKerukReklamasiStatus.ReturnedByKasubdit:
      case KerjaKerukReklamasiStatus.PerpanjanganReturnedByKasubdit:
        translate = 'Dikembalikan Kasubdit';
        break;
      case KerjaKerukReklamasiStatus.ApprovedByDirektur:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirektur:
        translate = 'Disetujui Direktur';
        break;
      case KerjaKerukReklamasiStatus.ReturnedByDirektur:
      case KerjaKerukReklamasiStatus.PerpanjanganReturnedByDirektur:
        translate = 'Dikembalikan Direktur';
        break;
      case KerjaKerukReklamasiStatus.ApprovedByKabagHukum:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedByKabagHukum:
        translate = 'Disetujui Kabag Hukum';
        break;
      case KerjaKerukReklamasiStatus.ReturnedByKabagHukum:
      case KerjaKerukReklamasiStatus.PerpanjanganReturnedByKabagHukum:
        translate = 'Dikembalikan Kabag Hukum';
        break;
      case KerjaKerukReklamasiStatus.ApprovedBySesdit:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedBySesdit:
        translate = 'Disetujui Sesdit';
        break;
      case KerjaKerukReklamasiStatus.ReturnedBySesdit:
      case KerjaKerukReklamasiStatus.PerpanjanganReturnedBySesdit:
        translate = 'Dikembalikan Sesdit';
        break;
      case KerjaKerukReklamasiStatus.ApprovedByDirjen:
      case KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirjen:
        translate = 'Disetujui Dirjen';
        break;
      case KerjaKerukReklamasiStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case KerjaKerukReklamasiStatus.InvoiceGenerated:
        translate = 'Invoice Terbuat';
        break;
      case KerjaKerukReklamasiStatus.Finished:
        translate = 'Selesai';
        break;
      case KerjaKerukReklamasiStatus.Revised:
        translate = 'Revisi';
        break;
      case KerjaKerukReklamasiStatus.Rejected:
        translate = 'Ditolak';
        break;
      case KerjaKerukReklamasiStatus.ReturnedByDirjen:
      case KerjaKerukReklamasiStatus.PerpanjanganReturnedByDirjen:
        translate = 'Dikembalikan Dirjen';
        break;
    }

    return translate;
  }
}
