import { Pipe, PipeTransform } from "@angular/core";
import { KerjaReklamasiStatus } from "@app/core/models/gen/kerjaReklamasiStatus";

@Pipe({
    name: 'translateKerjaReklamasiStatus',
    pure: true
})
export class TranslateKerjaReklamasiStatusPipe implements PipeTransform {
    transform(item: KerjaReklamasiStatus): string {
        if (item == null)
            return 'Draft';

        let translate = '';
        switch (item) {
            case KerjaReklamasiStatus.Submitted:
                translate = 'Diajukan';
                break;
            case KerjaReklamasiStatus.AuditDateAssigned:
                translate = 'Tanggal Audit Ditentukan';
                break;
            case KerjaReklamasiStatus.ApprovedByEvaluator:
                translate = 'Disetujui Evaluator';
                break;
            case KerjaReklamasiStatus.ApprovedByCoordinator:
                translate = 'Disetujui Koordinator';
                break;
            case KerjaReklamasiStatus.ReturnedByCoordinator:
                translate = 'Dikembalikan Koordinator';
                break;
            case KerjaReklamasiStatus.ApprovedByKasubdit:
                translate = 'Disetujui Kasubdit';
                break;
            case KerjaReklamasiStatus.ReturnedByKasubdit:
                translate = 'Dikembalikan Kasubdit';
                break;
            case KerjaReklamasiStatus.ApprovedByDirektur:
                translate = 'Disetujui Direktur';
                break;
            case KerjaReklamasiStatus.ReturnedByDirektur:
                translate = 'Dikembalikan Direktur';
                break;
            case KerjaReklamasiStatus.ApprovedByKabagHukum:
                translate = 'Disetujui Kabag Hukum';
                break;
            case KerjaReklamasiStatus.ReturnedByKabagHukum:
                translate = 'Dikembalikan Kabag Hukum';
                break;
            case KerjaReklamasiStatus.ApprovedBySesdit:
                translate = 'Disetujui Sesdit';
                break;
            case KerjaReklamasiStatus.ReturnedBySesdit:
                translate = 'Dikembalikan Sesdit';
                break;
            case KerjaReklamasiStatus.ApprovedByDirjen:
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
                translate = 'Dikembalikan Dirjen';
                break;
        }

        return translate;
    }
}
