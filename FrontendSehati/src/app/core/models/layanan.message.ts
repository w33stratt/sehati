import { ApprovalStatus } from "./gen/approvalStatus";
import { ApproveTaskDto } from "./gen/approveTaskDto";
import { BeritaAcaraPembangunanTersusTask } from "./gen/beritaAcaraPembangunanTersusTask";
import { BeritaAcaraPembangunanTuksTask } from "./gen/beritaAcaraPembangunanTuksTask";
import { BeritaAcaraPengembanganTersusTask } from "./gen/beritaAcaraPengembanganTersusTask";
import { BeritaAcaraPengembanganTuksTask } from "./gen/beritaAcaraPengembanganTuksTask";
import { BeritaAcaraPengoperasianTersusTask } from "./gen/beritaAcaraPengoperasianTersusTask";
import { BeritaAcaraPengoperasianTuksTask } from "./gen/beritaAcaraPengoperasianTuksTask";
import { BeritaAcaraPenyesuaianTersusTask } from "./gen/beritaAcaraPenyesuaianTersusTask";
import { BeritaAcaraPenyesuaianTuksTask } from "./gen/beritaAcaraPenyesuaianTuksTask";
import { BeritaAcaraPerpanjanganPembangunanTersusTask } from "./gen/beritaAcaraPerpanjanganPembangunanTersusTask";
import { BeritaAcaraPerpanjanganPembangunanTuksTask } from "./gen/beritaAcaraPerpanjanganPembangunanTuksTask";
import { BeritaAcaraPerpanjanganPengembanganTersusTask } from "./gen/beritaAcaraPerpanjanganPengembanganTersusTask";
import { BeritaAcaraPerpanjanganPengembanganTuksTask } from "./gen/beritaAcaraPerpanjanganPengembanganTuksTask";
import { BeritaAcaraPerpanjanganPengoperasianTersusTask } from "./gen/beritaAcaraPerpanjanganPengoperasianTersusTask";
import { BeritaAcaraPerpanjanganPengoperasianTuksTask } from "./gen/beritaAcaraPerpanjanganPengoperasianTuksTask";
import { EblankoTask } from "./gen/eblankoTask";
import { PemanfaatanGarisPantaiTask } from "./gen/pemanfaatanGarisPantaiTask";
import { PembangunanTersusTask } from "./gen/pembangunanTersusTask";
import { PembangunanTuksTask } from "./gen/pembangunanTuksTask";
import { PengembanganTersusTask } from "./gen/pengembanganTersusTask";
import { PengembanganTuksTask } from "./gen/pengembanganTuksTask";
import { PengoperasianTersusTask } from "./gen/pengoperasianTersusTask";
import { PengoperasianTuksTask } from "./gen/pengoperasianTuksTask";
import { PenyesuaianTersusTask } from "./gen/penyesuaianTersusTask";
import { PenyesuaianTuksTask } from "./gen/penyesuaianTuksTask";
import { PerpanjanganPembangunanTersusTask } from "./gen/perpanjanganPembangunanTersusTask";
import { PerpanjanganPembangunanTuksTask } from "./gen/perpanjanganPembangunanTuksTask";
import { PerpanjanganPengembanganTersusTask } from "./gen/perpanjanganPengembanganTersusTask";
import { PerpanjanganPengembanganTuksTask } from "./gen/perpanjanganPengembanganTuksTask";
import { PerpanjanganPengoperasianTersusTask } from "./gen/perpanjanganPengoperasianTersusTask";
import { PerpanjanganPengoperasianTuksTask } from "./gen/perpanjanganPengoperasianTuksTask";
import { RsoTask } from "./gen/rsoTask";
import { SiukakTask } from "./gen/siukakTask";

export const LayananSuccessMessage = (() => {
    const sharedMessages = {
        //BA
        AssignAuditDate: 'Tanggal peninjauan permohonan telah berhasil ditentukan',
        PortAuthorityVerification: 'Permohonan telah diverifikasi oleh KSOP',
        NavigationDistrictVerification: 'Permohonan telah diverifikasi oleh Distrik Navigasi',
        PortAuthorityApproval: 'Dokumen telah berhasil ditandatangani secara elektronik',

        //PERMIT (TERSUS, TUKS, RSO, SIUKAK, GARIS PANTAI)
        EvaluatorApproval: 'Permohonan telah diverifikasi oleh Evaluator',
        CoordinatorApproval: 'Permohonan telah diverifikasi oleh Koordinator',
        KasubditApproval: 'Permohonan telah diverifikasi oleh Kepala Sub Direktorat',
        DirekturApproval: 'Permohonan telah diverifikasi oleh Direktur',
        KabagHukumApproval: 'Permohonan telah diverifikasi oleh Kepala Bagian Hukum',
        SesditApproval: 'Permohonan telah diverifikasi oleh Sekretaris Direktorat',
        DirjenApproval: 'Dokumen telah berhasil ditandatangani secara elektronik',

        //SIUKAK
        PtsaApproval: 'Permohonan telah diverifikasi oleh PTSA',
        AssignEvaluator: 'Penugasan Auditor telah berhasil ditentukan',
        EvaluatorVerification: 'Permohonan telah diverifikasi oleh Auditor',
        NCUpload: 'NC telah berhasil diunggah',
        KasiApproval: 'Permohonan telah diverifikasi oleh Kasi',
        AssignPermitNumber: 'Nomor Izin telah berhasil ditentukan',
        DirjenSignature: 'Dokumen telah berhasil ditandatangani secara elektronik',
        Finalize: 'Permohonan berhasil disetujui',

        //RSO
        PresentationUpload: 'Presentasi telah berhasil diunggah',

        //E-Blanko
        OperatorVerification: 'Berhasil diverifikasi oleh Operator',
        TreasurerApproval: 'Berhasil disetujui Bendahara',
    };

    const tasks = [
        BeritaAcaraPembangunanTersusTask,
        BeritaAcaraPengoperasianTersusTask,
        BeritaAcaraPengembanganTersusTask,
        BeritaAcaraPenyesuaianTersusTask,
        BeritaAcaraPerpanjanganPembangunanTersusTask,
        BeritaAcaraPerpanjanganPengembanganTersusTask,
        BeritaAcaraPerpanjanganPengoperasianTersusTask,
        BeritaAcaraPembangunanTuksTask,
        BeritaAcaraPengoperasianTuksTask,
        BeritaAcaraPengembanganTuksTask,
        BeritaAcaraPenyesuaianTuksTask,
        BeritaAcaraPerpanjanganPembangunanTuksTask,
        BeritaAcaraPerpanjanganPengembanganTuksTask,
        BeritaAcaraPerpanjanganPengoperasianTuksTask,
        PembangunanTersusTask,
        PengoperasianTersusTask,
        PengembanganTersusTask,
        PenyesuaianTersusTask,
        PerpanjanganPembangunanTersusTask,
        PerpanjanganPengembanganTersusTask,
        PerpanjanganPengoperasianTersusTask,
        PembangunanTuksTask,
        PengoperasianTuksTask,
        PengembanganTuksTask,
        PenyesuaianTuksTask,
        PerpanjanganPembangunanTuksTask,
        PerpanjanganPengembanganTuksTask,
        PerpanjanganPengoperasianTuksTask,
        SiukakTask,
        RsoTask,
        PemanfaatanGarisPantaiTask,
        EblankoTask
    ];

    const result = {};

    tasks.forEach(task => {
        Object.keys(sharedMessages).forEach(key => {
            if (task.hasOwnProperty(key)) {
                if (task === RsoTask && key === 'AssignAuditDate') {
                    result[task[key]] = 'Tanggal presentasi telah berhasil ditentukan';
                } else {
                    result[task[key]] = sharedMessages[key];
                }
            }
        });
    });

    return result;
})();

export const getLayananApprovalMessage = (model: ApproveTaskDto, task: string): string => {
    let isRevised = model.status === ApprovalStatus.Revise;
    let isRejected = model.status === ApprovalStatus.Reject;
    let isReturned = model.status === ApprovalStatus.Return;
    let successMessage = LayananSuccessMessage[task];

    let message = isRevised
        ? 'Permohonan telah berhasil dikembalikan untuk proses revisi'
        : isRejected
            ? 'Permohonan telah berhasil ditolak'
            : isReturned
                ? 'Permohonan telah berhasil dikembalikan'
                : successMessage;
    return message;
}