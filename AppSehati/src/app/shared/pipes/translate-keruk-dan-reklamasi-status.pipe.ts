import { Pipe, PipeTransform } from "@angular/core";
import { KerjaKerukReklamasiStatus } from "@app/core/models/gen/kerjaKerukReklamasiStatus";

@Pipe({
    name: 'translateKerukDanReklamasiStatus',
    pure: true
})
export class TranslateKerukDanReklamasiStatusPipe implements PipeTransform {
    transform(item: KerjaKerukReklamasiStatus): string {
        if (item == null)
            return 'Draft';

        let translate = '';
        switch (item) {
            case KerjaKerukReklamasiStatus.Submitted:
                translate = 'Diajukan';
                break;
            case KerjaKerukReklamasiStatus.AuditDateAssigned:
                translate = 'Tanggal Audit Ditentukan';
                break;
            case KerjaKerukReklamasiStatus.ApprovedByEvaluator:
                translate = 'Disetujui Evaluator';
                break;
            case KerjaKerukReklamasiStatus.ApprovedByCoordinator:
                translate = 'Disetujui Koordinator';
                break;
            case KerjaKerukReklamasiStatus.ReturnedByCoordinator:
                translate = 'Dikembalikan Koordinator';
                break;
            case KerjaKerukReklamasiStatus.ApprovedByKasubdit:
                translate = 'Disetujui Kasubdit';
                break;
            case KerjaKerukReklamasiStatus.ReturnedByKasubdit:
                translate = 'Dikembalikan Kasubdit';
                break;
            case KerjaKerukReklamasiStatus.ApprovedByDirektur:
                translate = 'Disetujui Direktur';
                break;
            case KerjaKerukReklamasiStatus.ReturnedByDirektur:
                translate = 'Dikembalikan Direktur';
                break;
            case KerjaKerukReklamasiStatus.ApprovedByKabagHukum:
                translate = 'Disetujui Kabag Hukum';
                break;
            case KerjaKerukReklamasiStatus.ReturnedByKabagHukum:
                translate = 'Dikembalikan Kabag Hukum';
                break;
            case KerjaKerukReklamasiStatus.ApprovedBySesdit:
                translate = 'Disetujui Sesdit';
                break;
            case KerjaKerukReklamasiStatus.ReturnedBySesdit:
                translate = 'Dikembalikan Sesdit';
                break;
            case KerjaKerukReklamasiStatus.ApprovedByDirjen:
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
                translate = 'Dikembalikan Dirjen';
                break;
        }

        return translate;
    }
}
