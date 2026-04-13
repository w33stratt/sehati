import { BeritaAcaraPembangunanTersusStatus } from "@app/core/models/gen/beritaAcaraPembangunanTersusStatus";
import { BeritaAcaraPembangunanTuksStatus } from "@app/core/models/gen/beritaAcaraPembangunanTuksStatus";
import { BeritaAcaraPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPengembanganTersusStatus";
import { BeritaAcaraPengembanganTuksStatus } from "@app/core/models/gen/beritaAcaraPengembanganTuksStatus";
import { BeritaAcaraPengoperasianTersusStatus } from "@app/core/models/gen/beritaAcaraPengoperasianTersusStatus";
import { BeritaAcaraPengoperasianTuksStatus } from "@app/core/models/gen/beritaAcaraPengoperasianTuksStatus";
import { BeritaAcaraPenyesuaianTersusStatus } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusStatus";
import { BeritaAcaraPenyesuaianTuksStatus } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksStatus";
import { BeritaAcaraPerpanjanganPembangunanTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusStatus";
import { BeritaAcaraPerpanjanganPembangunanTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksStatus";
import { BeritaAcaraPerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusStatus";
import { BeritaAcaraPerpanjanganPengembanganTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksStatus";
import { BeritaAcaraPerpanjanganPengoperasianTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusStatus";
import { BeritaAcaraPerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksStatus";
import { EblankoStatus } from "@app/core/models/gen/eblankoStatus";
import { KerjaKerukReklamasiStatus } from "@app/core/models/gen/kerjaKerukReklamasiStatus";
import { KerjaKerukStatus } from "@app/core/models/gen/kerjaKerukStatus";
import { KerjaReklamasiStatus } from "@app/core/models/gen/kerjaReklamasiStatus";
import { LayananType } from "@app/core/models/gen/layananType";
import { PemanfaatanGarisPantaiStatus } from "@app/core/models/gen/pemanfaatanGarisPantaiStatus";
import { PemanfaatanInstalasiPerairanStatus } from "@app/core/models/gen/pemanfaatanInstalasiPerairanStatus";
import { PembangunanInstalasiPerairanStatus } from "@app/core/models/gen/pembangunanInstalasiPerairanStatus";
import { PembangunanTersusStatus } from "@app/core/models/gen/pembangunanTersusStatus";
import { PembangunanTuksStatus } from "@app/core/models/gen/pembangunanTuksStatus";
import { PembongkaranInstalasiPerairanStatus } from "@app/core/models/gen/pembongkaranInstalasiPerairanStatus";
import { PengembanganTersusStatus } from "@app/core/models/gen/pengembanganTersusStatus";
import { PengembanganTuksStatus } from "@app/core/models/gen/pengembanganTuksStatus";
import { PengoperasianTersusStatus } from "@app/core/models/gen/pengoperasianTersusStatus";
import { PengoperasianTuksStatus } from "@app/core/models/gen/pengoperasianTuksStatus";
import { PenyesuaianTersusStatus } from "@app/core/models/gen/penyesuaianTersusStatus";
import { PenyesuaianTuksStatus } from "@app/core/models/gen/penyesuaianTuksStatus";
import { PerpanjanganPembangunanTersusStatus } from "@app/core/models/gen/perpanjanganPembangunanTersusStatus";
import { PerpanjanganPembangunanTuksStatus } from "@app/core/models/gen/perpanjanganPembangunanTuksStatus";
import { PerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/perpanjanganPengembanganTersusStatus";
import { PerpanjanganPengembanganTuksStatus } from "@app/core/models/gen/perpanjanganPengembanganTuksStatus";
import { PerpanjanganPengoperasianTersusStatus } from "@app/core/models/gen/perpanjanganPengoperasianTersusStatus";
import { PerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/perpanjanganPengoperasianTuksStatus";
import { RsoStatus } from "@app/core/models/gen/rsoStatus";
import { SalvageStatus } from "@app/core/models/gen/salvageStatus";
import { SiukakStatus } from "@app/core/models/gen/siukakStatus";
import { SuttStatus } from "@app/core/models/gen/suttStatus";
import { LayananTypeTranslateConfigs } from "@app/core/models/layanan.config";

export interface LayananTransactionTimeline {
  statuses: number[], 
  title: string, 
  description?: string
}

export const getLayananTransactionTimelineConfigs: (layananType: LayananType) => LayananTransactionTimeline[] = (layananType) => {
  const translateFn = LayananTypeTranslateConfigs[layananType];  
  const config: {
    [key: number]: LayananTransactionTimeline[]
  } = {
    [LayananType.BaPembangunanTersus]: [
      { statuses: [BeritaAcaraPembangunanTersusStatus.Submitted], title: translateFn(BeritaAcaraPembangunanTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPembangunanTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPembangunanTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPembangunanTersusStatus.VerifiedByPortAuthority, BeritaAcaraPembangunanTersusStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPengoperasianTersus]: [
      { statuses: [BeritaAcaraPengoperasianTersusStatus.Submitted], title: translateFn(BeritaAcaraPengoperasianTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPengoperasianTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPengoperasianTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPengoperasianTersusStatus.VerifiedByPortAuthority], title: "Diverifikasi KSOP" },
    ],
    [LayananType.BaPengembanganTersus]: [
      { statuses: [BeritaAcaraPengembanganTersusStatus.Submitted], title: translateFn(BeritaAcaraPengembanganTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPengembanganTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPengembanganTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPengembanganTersusStatus.VerifiedByPortAuthority, BeritaAcaraPengembanganTersusStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPenyesuaianTersus]: [
      { statuses: [BeritaAcaraPenyesuaianTersusStatus.Submitted], title: translateFn(BeritaAcaraPenyesuaianTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPenyesuaianTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPenyesuaianTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPenyesuaianTersusStatus.VerifiedByPortAuthority, BeritaAcaraPenyesuaianTersusStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPerpanjanganPembangunanTersus]: [
      { statuses: [BeritaAcaraPerpanjanganPembangunanTersusStatus.Submitted], title: translateFn(BeritaAcaraPerpanjanganPembangunanTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPerpanjanganPembangunanTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPerpanjanganPembangunanTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByPortAuthority, BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPerpanjanganPengembanganTersus]: [
      { statuses: [BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted], title: translateFn(BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority, BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPerpanjanganPengoperasianTersus]: [
      { statuses: [BeritaAcaraPerpanjanganPengoperasianTersusStatus.Submitted], title: translateFn(BeritaAcaraPerpanjanganPengoperasianTersusStatus.Submitted) },
      { statuses: [BeritaAcaraPerpanjanganPengoperasianTersusStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPerpanjanganPengoperasianTersusStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPerpanjanganPengoperasianTersusStatus.VerifiedByPortAuthority], title: "Diverifikasi KSOP" },
    ],

    [LayananType.PembangunanTersus]: [
      { statuses: [PembangunanTersusStatus.Submitted], title: translateFn(PembangunanTersusStatus.Submitted) },
      { statuses: [PembangunanTersusStatus.ApprovedByEvaluator], title: translateFn(PembangunanTersusStatus.ApprovedByEvaluator) },
      { statuses: [PembangunanTersusStatus.ApprovedByCoordinator], title: translateFn(PembangunanTersusStatus.ApprovedByCoordinator) },
      { statuses: [PembangunanTersusStatus.ApprovedByKasubdit], title: translateFn(PembangunanTersusStatus.ApprovedByKasubdit) },
      { statuses: [PembangunanTersusStatus.ApprovedByDirektur], title: translateFn(PembangunanTersusStatus.ApprovedByDirektur) },
      { statuses: [PembangunanTersusStatus.ApprovedByKabagHukum], title: translateFn(PembangunanTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PembangunanTersusStatus.ApprovedByDirjen], title: translateFn(PembangunanTersusStatus.ApprovedByDirjen) },
      { statuses: [PembangunanTersusStatus.BillingGenerated], title: translateFn(PembangunanTersusStatus.BillingGenerated) },
      { statuses: [PembangunanTersusStatus.InvoiceGenerated], title: translateFn(PembangunanTersusStatus.InvoiceGenerated) },      
    ],
    [LayananType.PengoperasianTersus]: [
      { statuses: [PengoperasianTersusStatus.Submitted], title: translateFn(PengoperasianTersusStatus.Submitted) },
      { statuses: [PengoperasianTersusStatus.ApprovedByEvaluator], title: translateFn(PengoperasianTersusStatus.ApprovedByEvaluator) },
      { statuses: [PengoperasianTersusStatus.ApprovedByCoordinator], title: translateFn(PengoperasianTersusStatus.ApprovedByCoordinator) },
      { statuses: [PengoperasianTersusStatus.ApprovedByKasubdit], title: translateFn(PengoperasianTersusStatus.ApprovedByKasubdit) },
      { statuses: [PengoperasianTersusStatus.ApprovedByKabagHukum], title: translateFn(PengoperasianTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PengoperasianTersusStatus.ApprovedByDirektur], title: translateFn(PengoperasianTersusStatus.ApprovedByDirektur) },     
    ],
    [LayananType.PengembanganTersus]: [
      { statuses: [PengembanganTersusStatus.Submitted], title: translateFn(PengembanganTersusStatus.Submitted) },
      { statuses: [PengembanganTersusStatus.ApprovedByEvaluator], title: translateFn(PengembanganTersusStatus.ApprovedByEvaluator) },
      { statuses: [PengembanganTersusStatus.ApprovedByCoordinator], title: translateFn(PengembanganTersusStatus.ApprovedByCoordinator) },
      { statuses: [PengembanganTersusStatus.ApprovedByKasubdit], title: translateFn(PengembanganTersusStatus.ApprovedByKasubdit) },
      { statuses: [PengembanganTersusStatus.ApprovedByDirektur], title: translateFn(PengembanganTersusStatus.ApprovedByDirektur) },
      { statuses: [PengembanganTersusStatus.ApprovedByKabagHukum], title: translateFn(PengembanganTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PengembanganTersusStatus.ApprovedByDirjen], title: translateFn(PengembanganTersusStatus.ApprovedByDirjen) },
      { statuses: [PengembanganTersusStatus.BillingGenerated], title: translateFn(PengembanganTersusStatus.BillingGenerated) },
      { statuses: [PengembanganTersusStatus.InvoiceGenerated], title: translateFn(PengembanganTersusStatus.InvoiceGenerated) },      
    ],
    [LayananType.PenyesuaianTersus]: [
      { statuses: [PenyesuaianTersusStatus.Submitted], title: translateFn(PenyesuaianTersusStatus.Submitted) },
      { statuses: [PenyesuaianTersusStatus.ApprovedByEvaluator], title: translateFn(PenyesuaianTersusStatus.ApprovedByEvaluator) },
      { statuses: [PenyesuaianTersusStatus.ApprovedByCoordinator], title: translateFn(PenyesuaianTersusStatus.ApprovedByCoordinator) },
      { statuses: [PenyesuaianTersusStatus.ApprovedByKasubdit], title: translateFn(PenyesuaianTersusStatus.ApprovedByKasubdit) },
      { statuses: [PenyesuaianTersusStatus.ApprovedByKabagHukum], title: translateFn(PenyesuaianTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PenyesuaianTersusStatus.ApprovedByDirektur], title: translateFn(PenyesuaianTersusStatus.ApprovedByDirektur) },
      { statuses: [PenyesuaianTersusStatus.BillingGenerated], title: translateFn(PenyesuaianTersusStatus.BillingGenerated) },
      { statuses: [PenyesuaianTersusStatus.InvoiceGenerated], title: translateFn(PenyesuaianTersusStatus.InvoiceGenerated) },      
    ],
    [LayananType.PerpanjanganPembangunanTersus]: [
      { statuses: [PerpanjanganPembangunanTersusStatus.Submitted], title: translateFn(PerpanjanganPembangunanTersusStatus.Submitted) },
      { statuses: [PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator], title: translateFn(PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator) },
      { statuses: [PerpanjanganPembangunanTersusStatus.ApprovedByCoordinator], title: translateFn(PerpanjanganPembangunanTersusStatus.ApprovedByCoordinator) },
      { statuses: [PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit], title: translateFn(PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit) },
      { statuses: [PerpanjanganPembangunanTersusStatus.ApprovedByDirektur], title: translateFn(PerpanjanganPembangunanTersusStatus.ApprovedByDirektur) },
      { statuses: [PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum], title: translateFn(PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PerpanjanganPembangunanTersusStatus.ApprovedByDirjen], title: translateFn(PerpanjanganPembangunanTersusStatus.ApprovedByDirjen) },
      { statuses: [PerpanjanganPembangunanTersusStatus.BillingGenerated], title: translateFn(PerpanjanganPembangunanTersusStatus.BillingGenerated) },
      { statuses: [PerpanjanganPembangunanTersusStatus.InvoiceGenerated], title: translateFn(PerpanjanganPembangunanTersusStatus.InvoiceGenerated) },      
    ],
    [LayananType.PerpanjanganPengembanganTersus]: [
      { statuses: [PerpanjanganPengembanganTersusStatus.Submitted], title: translateFn(PerpanjanganPengembanganTersusStatus.Submitted) },
      { statuses: [PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator], title: translateFn(PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator) },
      { statuses: [PerpanjanganPengembanganTersusStatus.ApprovedByCoordinator], title: translateFn(PerpanjanganPengembanganTersusStatus.ApprovedByCoordinator) },
      { statuses: [PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit], title: translateFn(PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit) },
      { statuses: [PerpanjanganPengembanganTersusStatus.ApprovedByDirektur], title: translateFn(PerpanjanganPengembanganTersusStatus.ApprovedByDirektur) },
      { statuses: [PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum], title: translateFn(PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PerpanjanganPengembanganTersusStatus.ApprovedByDirjen], title: translateFn(PerpanjanganPengembanganTersusStatus.ApprovedByDirjen) },
      { statuses: [PerpanjanganPengembanganTersusStatus.BillingGenerated], title: translateFn(PerpanjanganPengembanganTersusStatus.BillingGenerated) },
      { statuses: [PerpanjanganPengembanganTersusStatus.InvoiceGenerated], title: translateFn(PerpanjanganPengembanganTersusStatus.InvoiceGenerated) },      
    ],
    [LayananType.PerpanjanganPengoperasianTersus]: [
      { statuses: [PerpanjanganPengoperasianTersusStatus.Submitted], title: translateFn(PerpanjanganPengoperasianTersusStatus.Submitted) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator], title: translateFn(PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.ApprovedByCoordinator], title: translateFn(PerpanjanganPengoperasianTersusStatus.ApprovedByCoordinator) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit], title: translateFn(PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum], title: translateFn(PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur], title: translateFn(PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.BillingGenerated], title: translateFn(PerpanjanganPengoperasianTersusStatus.BillingGenerated) },
      { statuses: [PerpanjanganPengoperasianTersusStatus.InvoiceGenerated], title: translateFn(PerpanjanganPengoperasianTersusStatus.InvoiceGenerated) },      
    ],


    //TUKS
    [LayananType.BaPembangunanTuks]: [
      { statuses: [BeritaAcaraPembangunanTuksStatus.Submitted], title: translateFn(BeritaAcaraPembangunanTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPembangunanTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPembangunanTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPembangunanTuksStatus.VerifiedByPortAuthority, BeritaAcaraPembangunanTuksStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPengoperasianTuks]: [
      { statuses: [BeritaAcaraPengoperasianTuksStatus.Submitted], title: translateFn(BeritaAcaraPengoperasianTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority], title: "Diverifikasi KSOP" },
    ],
    [LayananType.BaPengembanganTuks]: [
      { statuses: [BeritaAcaraPengembanganTuksStatus.Submitted], title: translateFn(BeritaAcaraPengembanganTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPengembanganTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPengembanganTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPengembanganTuksStatus.VerifiedByPortAuthority, BeritaAcaraPengembanganTuksStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPenyesuaianTuks]: [
      { statuses: [BeritaAcaraPenyesuaianTuksStatus.Submitted], title: translateFn(BeritaAcaraPenyesuaianTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority, BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPerpanjanganPembangunanTuks]: [
      { statuses: [BeritaAcaraPerpanjanganPembangunanTuksStatus.Submitted], title: translateFn(BeritaAcaraPerpanjanganPembangunanTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPerpanjanganPembangunanTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPerpanjanganPembangunanTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByPortAuthority, BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPerpanjanganPengembanganTuks]: [
      { statuses: [BeritaAcaraPerpanjanganPengembanganTuksStatus.Submitted], title: translateFn(BeritaAcaraPerpanjanganPengembanganTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPerpanjanganPengembanganTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPerpanjanganPengembanganTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByPortAuthority, BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByNavigationDistrict], title: "Diverifikasi KSOP/DISNAV" },
    ],
    [LayananType.BaPerpanjanganPengoperasianTuks]: [
      { statuses: [BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted], title: translateFn(BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted) },
      { statuses: [BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned], title: translateFn(BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned) },
      { statuses: [BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority], title: "Diverifikasi KSOP" },
    ],

    [LayananType.PembangunanTuks]: [
      { statuses: [PembangunanTuksStatus.Submitted], title: translateFn(PembangunanTuksStatus.Submitted) },
      { statuses: [PembangunanTuksStatus.ApprovedByEvaluator], title: translateFn(PembangunanTuksStatus.ApprovedByEvaluator) },
      { statuses: [PembangunanTuksStatus.ApprovedByCoordinator], title: translateFn(PembangunanTuksStatus.ApprovedByCoordinator) },
      { statuses: [PembangunanTuksStatus.ApprovedByKasubdit], title: translateFn(PembangunanTuksStatus.ApprovedByKasubdit) },
      { statuses: [PembangunanTuksStatus.ApprovedByDirektur], title: translateFn(PembangunanTuksStatus.ApprovedByDirektur) },
      { statuses: [PembangunanTuksStatus.ApprovedByKabagHukum], title: translateFn(PembangunanTuksStatus.ApprovedByKabagHukum) },
      { statuses: [PembangunanTuksStatus.ApprovedByDirjen], title: translateFn(PembangunanTuksStatus.ApprovedByDirjen) },
      { statuses: [PembangunanTuksStatus.BillingGenerated], title: translateFn(PembangunanTuksStatus.BillingGenerated) },
      { statuses: [PembangunanTuksStatus.InvoiceGenerated], title: translateFn(PembangunanTuksStatus.InvoiceGenerated) },      
    ],
    [LayananType.PengoperasianTuks]: [
      { statuses: [PengoperasianTuksStatus.Submitted], title: translateFn(PengoperasianTuksStatus.Submitted) },
      { statuses: [PengoperasianTuksStatus.ApprovedByEvaluator], title: translateFn(PengoperasianTuksStatus.ApprovedByEvaluator) },
      { statuses: [PengoperasianTuksStatus.ApprovedByCoordinator], title: translateFn(PengoperasianTuksStatus.ApprovedByCoordinator) },
      { statuses: [PengoperasianTuksStatus.ApprovedByKasubdit], title: translateFn(PengoperasianTuksStatus.ApprovedByKasubdit) },
      { statuses: [PengoperasianTuksStatus.ApprovedByKabagHukum], title: translateFn(PengoperasianTuksStatus.ApprovedByKabagHukum) },    
      { statuses: [PengoperasianTuksStatus.ApprovedByDirektur], title: translateFn(PengoperasianTuksStatus.ApprovedByDirektur) }, 
    ],
    [LayananType.PengembanganTuks]: [
      { statuses: [PengembanganTuksStatus.Submitted], title: translateFn(PengembanganTuksStatus.Submitted) },
      { statuses: [PengembanganTuksStatus.ApprovedByEvaluator], title: translateFn(PengembanganTuksStatus.ApprovedByEvaluator) },
      { statuses: [PengembanganTuksStatus.ApprovedByCoordinator], title: translateFn(PengembanganTuksStatus.ApprovedByCoordinator) },
      { statuses: [PengembanganTuksStatus.ApprovedByKasubdit], title: translateFn(PengembanganTuksStatus.ApprovedByKasubdit) },
      { statuses: [PengembanganTuksStatus.ApprovedByDirektur], title: translateFn(PengembanganTuksStatus.ApprovedByDirektur) },
      { statuses: [PengembanganTuksStatus.ApprovedByKabagHukum], title: translateFn(PengembanganTuksStatus.ApprovedByKabagHukum) },
      { statuses: [PengembanganTuksStatus.ApprovedByDirjen], title: translateFn(PengembanganTuksStatus.ApprovedByDirjen) },
      { statuses: [PengembanganTuksStatus.BillingGenerated], title: translateFn(PengembanganTuksStatus.BillingGenerated) },
      { statuses: [PengembanganTuksStatus.InvoiceGenerated], title: translateFn(PengembanganTuksStatus.InvoiceGenerated) },      
    ],
    [LayananType.PenyesuaianTuks]: [
      { statuses: [PenyesuaianTuksStatus.Submitted], title: translateFn(PenyesuaianTuksStatus.Submitted) },
      { statuses: [PenyesuaianTuksStatus.ApprovedByEvaluator], title: translateFn(PenyesuaianTuksStatus.ApprovedByEvaluator) },
      { statuses: [PenyesuaianTuksStatus.ApprovedByCoordinator], title: translateFn(PenyesuaianTuksStatus.ApprovedByCoordinator) },
      { statuses: [PenyesuaianTuksStatus.ApprovedByKasubdit], title: translateFn(PenyesuaianTuksStatus.ApprovedByKasubdit) },
      { statuses: [PenyesuaianTuksStatus.ApprovedByKabagHukum], title: translateFn(PenyesuaianTuksStatus.ApprovedByKabagHukum) },
      { statuses: [PenyesuaianTuksStatus.ApprovedByDirektur], title: translateFn(PenyesuaianTuksStatus.ApprovedByDirektur) },
      { statuses: [PenyesuaianTuksStatus.BillingGenerated], title: translateFn(PenyesuaianTuksStatus.BillingGenerated) },
      { statuses: [PenyesuaianTuksStatus.InvoiceGenerated], title: translateFn(PenyesuaianTuksStatus.InvoiceGenerated) },      
    ],
    [LayananType.PerpanjanganPembangunanTuks]: [
      { statuses: [PerpanjanganPembangunanTuksStatus.Submitted], title: translateFn(PerpanjanganPembangunanTuksStatus.Submitted) },
      { statuses: [PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator], title: translateFn(PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator) },
      { statuses: [PerpanjanganPembangunanTuksStatus.ApprovedByCoordinator], title: translateFn(PerpanjanganPembangunanTuksStatus.ApprovedByCoordinator) },
      { statuses: [PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit], title: translateFn(PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit) },
      { statuses: [PerpanjanganPembangunanTuksStatus.ApprovedByDirektur], title: translateFn(PerpanjanganPembangunanTuksStatus.ApprovedByDirektur) },
      { statuses: [PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum], title: translateFn(PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum) },
      { statuses: [PerpanjanganPembangunanTuksStatus.ApprovedByDirjen], title: translateFn(PerpanjanganPembangunanTuksStatus.ApprovedByDirjen) },
      { statuses: [PerpanjanganPembangunanTuksStatus.BillingGenerated], title: translateFn(PerpanjanganPembangunanTuksStatus.BillingGenerated) },
      { statuses: [PerpanjanganPembangunanTuksStatus.InvoiceGenerated], title: translateFn(PerpanjanganPembangunanTuksStatus.InvoiceGenerated) },      
    ],
    [LayananType.PerpanjanganPengembanganTuks]: [
      { statuses: [PerpanjanganPengembanganTuksStatus.Submitted], title: translateFn(PerpanjanganPengembanganTuksStatus.Submitted) },
      { statuses: [PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator], title: translateFn(PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator) },
      { statuses: [PerpanjanganPengembanganTuksStatus.ApprovedByCoordinator], title: translateFn(PerpanjanganPengembanganTuksStatus.ApprovedByCoordinator) },
      { statuses: [PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit], title: translateFn(PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit) },
      { statuses: [PerpanjanganPengembanganTuksStatus.ApprovedByDirektur], title: translateFn(PerpanjanganPengembanganTuksStatus.ApprovedByDirektur) },
      { statuses: [PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum], title: translateFn(PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum) },
      { statuses: [PerpanjanganPengembanganTuksStatus.ApprovedByDirjen], title: translateFn(PerpanjanganPengembanganTuksStatus.ApprovedByDirjen) },
      { statuses: [PerpanjanganPengembanganTuksStatus.BillingGenerated], title: translateFn(PerpanjanganPengembanganTuksStatus.BillingGenerated) },
      { statuses: [PerpanjanganPengembanganTuksStatus.InvoiceGenerated], title: translateFn(PerpanjanganPengembanganTuksStatus.InvoiceGenerated) },      
    ],
    [LayananType.PerpanjanganPengoperasianTuks]: [
      { statuses: [PerpanjanganPengoperasianTuksStatus.Submitted], title: translateFn(PerpanjanganPengoperasianTuksStatus.Submitted) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator], title: translateFn(PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.ApprovedByCoordinator], title: translateFn(PerpanjanganPengoperasianTuksStatus.ApprovedByCoordinator) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit], title: translateFn(PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum], title: translateFn(PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur], title: translateFn(PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.BillingGenerated], title: translateFn(PerpanjanganPengoperasianTuksStatus.BillingGenerated) },
      { statuses: [PerpanjanganPengoperasianTuksStatus.InvoiceGenerated], title: translateFn(PerpanjanganPengoperasianTuksStatus.InvoiceGenerated) },      
    ],

    //RSO
    [LayananType.Rso]: [
      { statuses: [RsoStatus.Submitted], title: translateFn(RsoStatus.Submitted) },
      { statuses: [RsoStatus.AuditDateAssigned], title: translateFn(RsoStatus.AuditDateAssigned) },
      { statuses: [RsoStatus.PresentationUpload], title: translateFn(RsoStatus.PresentationUpload) },
      { statuses: [RsoStatus.ApprovedByEvaluator], title: translateFn(RsoStatus.ApprovedByEvaluator) },
      { statuses: [RsoStatus.ApprovedByCoordinator], title: translateFn(RsoStatus.ApprovedByCoordinator) },
      { statuses: [RsoStatus.ApprovedByKasubdit], title: translateFn(RsoStatus.ApprovedByKasubdit) },
      { statuses: [RsoStatus.ApprovedByDirektur], title: translateFn(RsoStatus.ApprovedByDirektur) },
      { statuses: [RsoStatus.ApprovedByKabagHukum], title: translateFn(RsoStatus.ApprovedByKabagHukum) },
      { statuses: [RsoStatus.ApprovedBySesdit], title: translateFn(RsoStatus.ApprovedBySesdit) },
      { statuses: [RsoStatus.ApprovedByDirjen], title: translateFn(RsoStatus.ApprovedByDirjen) },
      { statuses: [RsoStatus.BillingGenerated], title: translateFn(RsoStatus.BillingGenerated) },
      { statuses: [RsoStatus.InvoiceGenerated], title: translateFn(RsoStatus.InvoiceGenerated) },
      { statuses: [RsoStatus.ReceiptGenerated], title: translateFn(RsoStatus.ReceiptGenerated) },
    ],

    //PEMANFAATAN GARIS PANTAI
    [LayananType.PemanfaatanGarisPantai]: [
      { statuses: [PemanfaatanGarisPantaiStatus.Submitted], title: translateFn(PemanfaatanGarisPantaiStatus.Submitted) },
      { statuses: [PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority], title: translateFn(PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority) },
      { statuses: [PemanfaatanGarisPantaiStatus.ApprovedByEvaluator], title: translateFn(PemanfaatanGarisPantaiStatus.ApprovedByEvaluator) },
      { statuses: [PemanfaatanGarisPantaiStatus.ApprovedByCoordinator], title: translateFn(PemanfaatanGarisPantaiStatus.ApprovedByCoordinator) },
      { statuses: [PemanfaatanGarisPantaiStatus.ApprovedByKasubdit], title: translateFn(PemanfaatanGarisPantaiStatus.ApprovedByKasubdit) },
      { statuses: [PemanfaatanGarisPantaiStatus.ApprovedByDirektur], title: translateFn(PemanfaatanGarisPantaiStatus.ApprovedByDirektur) },
      { statuses: [PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum], title: translateFn(PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum) },
      { statuses: [PemanfaatanGarisPantaiStatus.ApprovedByDirjen], title: translateFn(PemanfaatanGarisPantaiStatus.ApprovedByDirjen) },
    ],
    
    //SIUKAK
    [LayananType.Siukak]: [
      { statuses: [SiukakStatus.Submitted], title: translateFn(SiukakStatus.Submitted) },
      { statuses: [SiukakStatus.ApprovedByPtsa], title: translateFn(SiukakStatus.ApprovedByPtsa) },
      { statuses: [SiukakStatus.EvaluatorAssigned], title: translateFn(SiukakStatus.EvaluatorAssigned) },
      { statuses: [SiukakStatus.AuditDateAssigned], title: translateFn(SiukakStatus.AuditDateAssigned) },
      { statuses: [SiukakStatus.VerifiedByEvaluator], title: translateFn(SiukakStatus.VerifiedByEvaluator) },
      { statuses: [SiukakStatus.RequiringNCToBeUploaded], title: translateFn(SiukakStatus.RequiringNCToBeUploaded) },
      { statuses: [SiukakStatus.NCUploaded], title: translateFn(SiukakStatus.NCUploaded) },
      { statuses: [SiukakStatus.EvaluationBillingGenerated], title: translateFn(SiukakStatus.EvaluationBillingGenerated) },
      { statuses: [SiukakStatus.EvaluationInvoiceGenerated], title: translateFn(SiukakStatus.EvaluationInvoiceGenerated) },
      { statuses: [SiukakStatus.EvaluationReceiptGenerated], title: translateFn(SiukakStatus.EvaluationReceiptGenerated) },
      { statuses: [SiukakStatus.ApprovedByKasi], title: translateFn(SiukakStatus.ApprovedByKasi) },
      { statuses: [SiukakStatus.ApprovedByKasubdit], title: translateFn(SiukakStatus.ApprovedByKasubdit) },
      { statuses: [SiukakStatus.ApprovedByDirektur], title: translateFn(SiukakStatus.ApprovedByDirektur) },
      { statuses: [SiukakStatus.ApprovedByKabagHukum], title: translateFn(SiukakStatus.ApprovedByKabagHukum) },
      { statuses: [SiukakStatus.PermitNumberAssigned], title: translateFn(SiukakStatus.PermitNumberAssigned) },
      { statuses: [SiukakStatus.ApprovedByDirjen], title: translateFn(SiukakStatus.ApprovedByDirjen) },
      { statuses: [SiukakStatus.BillingGenerated], title: translateFn(SiukakStatus.BillingGenerated) },
      { statuses: [SiukakStatus.InvoiceGenerated], title: translateFn(SiukakStatus.InvoiceGenerated) },
      { statuses: [SiukakStatus.ReceiptGenerated], title: translateFn(SiukakStatus.ReceiptGenerated) },
      { statuses: [SiukakStatus.SignedByDirjen], title: translateFn(SiukakStatus.SignedByDirjen) },
    ],

    //E-Blanko
    [LayananType.Eblanko]: [
      { statuses: [EblankoStatus.Submitted], title: translateFn(EblankoStatus.Submitted) },
      { statuses: [EblankoStatus.VerifiedByCoordinator], title: translateFn(EblankoStatus.VerifiedByCoordinator) },
      { statuses: [EblankoStatus.VerifiedByTreasurer], title: translateFn(EblankoStatus.VerifiedByTreasurer) },
      { statuses: [EblankoStatus.BillingGenerated], title: translateFn(EblankoStatus.BillingGenerated) },
      { statuses: [EblankoStatus.InvoiceGenerated], title: translateFn(EblankoStatus.InvoiceGenerated) },
    ],

    //KERUK
    [LayananType.KerjaKeruk]: [
      { statuses: [KerjaKerukStatus.Submitted], title: translateFn(KerjaKerukStatus.Submitted) },
      { statuses: [KerjaKerukStatus.AuditDateAssigned], title: translateFn(KerjaKerukStatus.AuditDateAssigned) },
      { statuses: [KerjaKerukStatus.ApprovedByEvaluator], title: translateFn(KerjaKerukStatus.ApprovedByEvaluator) },
      { statuses: [KerjaKerukStatus.ApprovedByCoordinator], title: translateFn(KerjaKerukStatus.ApprovedByCoordinator) },
      { statuses: [KerjaKerukStatus.ApprovedByKasubdit], title: translateFn(KerjaKerukStatus.ApprovedByKasubdit) },
      { statuses: [KerjaKerukStatus.ApprovedByDirektur], title: translateFn(KerjaKerukStatus.ApprovedByDirektur) },
      { statuses: [KerjaKerukStatus.ApprovedByKabagHukum], title: translateFn(KerjaKerukStatus.ApprovedByKabagHukum) },
      { statuses: [KerjaKerukStatus.ApprovedBySesdit], title: translateFn(KerjaKerukStatus.ApprovedBySesdit) },
      { statuses: [KerjaKerukStatus.ApprovedByDirjen], title: translateFn(KerjaKerukStatus.ApprovedByDirjen) },
      { statuses: [KerjaKerukStatus.BillingGenerated], title: translateFn(KerjaKerukStatus.BillingGenerated) },
      { statuses: [KerjaKerukStatus.InvoiceGenerated], title: translateFn(KerjaKerukStatus.InvoiceGenerated) },
    ],
    [LayananType.KerjaReklamasi]: [
      { statuses: [KerjaReklamasiStatus.Submitted], title: translateFn(KerjaReklamasiStatus.Submitted) },
      { statuses: [KerjaReklamasiStatus.AuditDateAssigned], title: translateFn(KerjaReklamasiStatus.AuditDateAssigned) },
      { statuses: [KerjaReklamasiStatus.ApprovedByEvaluator], title: translateFn(KerjaReklamasiStatus.ApprovedByEvaluator) },
      { statuses: [KerjaReklamasiStatus.ApprovedByCoordinator], title: translateFn(KerjaReklamasiStatus.ApprovedByCoordinator) },
      { statuses: [KerjaReklamasiStatus.ApprovedByKasubdit], title: translateFn(KerjaReklamasiStatus.ApprovedByKasubdit) },
      { statuses: [KerjaReklamasiStatus.ApprovedByDirektur], title: translateFn(KerjaReklamasiStatus.ApprovedByDirektur) },
      { statuses: [KerjaReklamasiStatus.ApprovedByKabagHukum], title: translateFn(KerjaReklamasiStatus.ApprovedByKabagHukum) },
      { statuses: [KerjaReklamasiStatus.ApprovedBySesdit], title: translateFn(KerjaReklamasiStatus.ApprovedBySesdit) },
      { statuses: [KerjaReklamasiStatus.ApprovedByDirjen], title: translateFn(KerjaReklamasiStatus.ApprovedByDirjen) },
      { statuses: [KerjaReklamasiStatus.BillingGenerated], title: translateFn(KerjaReklamasiStatus.BillingGenerated) },
      { statuses: [KerjaReklamasiStatus.InvoiceGenerated], title: translateFn(KerjaReklamasiStatus.InvoiceGenerated) },
    ],
    [LayananType.KerjaKerukReklamasi]: [
      { statuses: [KerjaKerukReklamasiStatus.Submitted], title: translateFn(KerjaKerukReklamasiStatus.Submitted) },
      { statuses: [KerjaKerukReklamasiStatus.AuditDateAssigned], title: translateFn(KerjaKerukReklamasiStatus.AuditDateAssigned) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedByEvaluator], title: translateFn(KerjaKerukReklamasiStatus.ApprovedByEvaluator) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedByCoordinator], title: translateFn(KerjaKerukReklamasiStatus.ApprovedByCoordinator) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedByKasubdit], title: translateFn(KerjaKerukReklamasiStatus.ApprovedByKasubdit) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedByDirektur], title: translateFn(KerjaKerukReklamasiStatus.ApprovedByDirektur) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedByKabagHukum], title: translateFn(KerjaKerukReklamasiStatus.ApprovedByKabagHukum) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedBySesdit], title: translateFn(KerjaKerukReklamasiStatus.ApprovedBySesdit) },
      { statuses: [KerjaKerukReklamasiStatus.ApprovedByDirjen], title: translateFn(KerjaKerukReklamasiStatus.ApprovedByDirjen) },
      { statuses: [KerjaKerukReklamasiStatus.BillingGenerated], title: translateFn(KerjaKerukReklamasiStatus.BillingGenerated) },
      { statuses: [KerjaKerukReklamasiStatus.InvoiceGenerated], title: translateFn(KerjaKerukReklamasiStatus.InvoiceGenerated) },
    ],
    [LayananType.PerpanjanganKerjaKeruk]: [
      { statuses: [KerjaKerukStatus.Submitted], title: translateFn(KerjaKerukStatus.Submitted) },
      { statuses: [KerjaKerukStatus.PerpanjanganAuditDateAssigned], title: translateFn(KerjaKerukStatus.PerpanjanganAuditDateAssigned) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedByEvaluator], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedByEvaluator) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedByCoordinator], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedByCoordinator) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedByKasubdit], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedByKasubdit) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedByDirektur], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedByDirektur) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedByKabagHukum], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedByKabagHukum) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedBySesdit], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedBySesdit) },
      { statuses: [KerjaKerukStatus.PerpanjanganApprovedByDirjen], title: translateFn(KerjaKerukStatus.PerpanjanganApprovedByDirjen) },
      { statuses: [KerjaKerukStatus.BillingGenerated], title: translateFn(KerjaKerukStatus.BillingGenerated) },
      { statuses: [KerjaKerukStatus.InvoiceGenerated], title: translateFn(KerjaKerukStatus.InvoiceGenerated) },
    ],
    [LayananType.PerpanjanganKerjaReklamasi]: [
      { statuses: [KerjaReklamasiStatus.Submitted], title: translateFn(KerjaReklamasiStatus.Submitted) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganAuditDateAssigned], title: translateFn(KerjaReklamasiStatus.PerpanjanganAuditDateAssigned) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedByCoordinator], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedByCoordinator) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedByDirektur], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedByDirektur) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedByKabagHukum], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedByKabagHukum) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedBySesdit], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedBySesdit) },
      { statuses: [KerjaReklamasiStatus.PerpanjanganApprovedByDirjen], title: translateFn(KerjaReklamasiStatus.PerpanjanganApprovedByDirjen) },
      { statuses: [KerjaReklamasiStatus.BillingGenerated], title: translateFn(KerjaReklamasiStatus.BillingGenerated) },
      { statuses: [KerjaReklamasiStatus.InvoiceGenerated], title: translateFn(KerjaReklamasiStatus.InvoiceGenerated) },
    ],
    [LayananType.PerpanjanganKerjaKerukReklamasi]: [
      { statuses: [KerjaKerukReklamasiStatus.Submitted], title: translateFn(KerjaKerukReklamasiStatus.Submitted) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganAuditDateAssigned], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganAuditDateAssigned) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedByCoordinator], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedByCoordinator) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirektur], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirektur) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedByKabagHukum], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedByKabagHukum) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedBySesdit], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedBySesdit) },
      { statuses: [KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirjen], title: translateFn(KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirjen) },
      { statuses: [KerjaKerukReklamasiStatus.BillingGenerated], title: translateFn(KerjaKerukReklamasiStatus.BillingGenerated) },
      { statuses: [KerjaKerukReklamasiStatus.InvoiceGenerated], title: translateFn(KerjaKerukReklamasiStatus.InvoiceGenerated) },
    ],

    //PBA
    [LayananType.PembangunanInstalasiPerairan]: [
      { statuses: [PembangunanInstalasiPerairanStatus.Submitted], title: translateFn(PembangunanInstalasiPerairanStatus.Submitted) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedByEvaluator], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedByEvaluator) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedByCoordinator], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedByCoordinator) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedByKasubdit], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedByKasubdit) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedByDirektur], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedByDirektur) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedByKabagHukum], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedByKabagHukum) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedBySesdit], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedBySesdit) },
      { statuses: [PembangunanInstalasiPerairanStatus.ApprovedByDirjen], title: translateFn(PembangunanInstalasiPerairanStatus.ApprovedByDirjen) },
      { statuses: [PembangunanInstalasiPerairanStatus.BillingGenerated], title: translateFn(PembangunanInstalasiPerairanStatus.BillingGenerated) },
      { statuses: [PembangunanInstalasiPerairanStatus.InvoiceGenerated], title: translateFn(PembangunanInstalasiPerairanStatus.InvoiceGenerated) },
    ],
    [LayananType.PembongkaranInstalasiPerairan]: [
      { statuses: [PembongkaranInstalasiPerairanStatus.Submitted], title: translateFn(PembongkaranInstalasiPerairanStatus.Submitted) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedByCoordinator], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedByCoordinator) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedByDirektur], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedByDirektur) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedByKabagHukum], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedByKabagHukum) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedBySesdit], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedBySesdit) },
      { statuses: [PembongkaranInstalasiPerairanStatus.ApprovedByDirjen], title: translateFn(PembongkaranInstalasiPerairanStatus.ApprovedByDirjen) },
      { statuses: [PembongkaranInstalasiPerairanStatus.BillingGenerated], title: translateFn(PembongkaranInstalasiPerairanStatus.BillingGenerated) },
      { statuses: [PembongkaranInstalasiPerairanStatus.InvoiceGenerated], title: translateFn(PembongkaranInstalasiPerairanStatus.InvoiceGenerated) },
    ],
    [LayananType.PemanfaatanInstalasiPerairan]: [
      { statuses: [PemanfaatanInstalasiPerairanStatus.Submitted], title: translateFn(PemanfaatanInstalasiPerairanStatus.Submitted) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedByCoordinator], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedByCoordinator) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedByDirektur], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedByDirektur) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedByKabagHukum], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedByKabagHukum) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedBySesdit], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedBySesdit) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.ApprovedByDirjen], title: translateFn(PemanfaatanInstalasiPerairanStatus.ApprovedByDirjen) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.BillingGenerated], title: translateFn(PemanfaatanInstalasiPerairanStatus.BillingGenerated) },
      { statuses: [PemanfaatanInstalasiPerairanStatus.InvoiceGenerated], title: translateFn(PemanfaatanInstalasiPerairanStatus.InvoiceGenerated) },
    ],
    [LayananType.Salvage]: [
      { statuses: [SalvageStatus.Submitted], title: translateFn(SalvageStatus.Submitted) },
      { statuses: [SalvageStatus.ApprovedByEvaluator], title: translateFn(SalvageStatus.ApprovedByEvaluator) },
      { statuses: [SalvageStatus.ApprovedByCoordinator], title: translateFn(SalvageStatus.ApprovedByCoordinator) },
      { statuses: [SalvageStatus.ApprovedByKasubdit], title: translateFn(SalvageStatus.ApprovedByKasubdit) },
      { statuses: [SalvageStatus.ApprovedByDirektur], title: translateFn(SalvageStatus.ApprovedByDirektur) },
      { statuses: [SalvageStatus.BillingGenerated], title: translateFn(SalvageStatus.BillingGenerated) },
      { statuses: [SalvageStatus.InvoiceGenerated], title: translateFn(SalvageStatus.InvoiceGenerated) },
    ],
    [LayananType.Sutt]: [
      { statuses: [SuttStatus.Submitted], title: translateFn(SuttStatus.Submitted) },
      { statuses: [SuttStatus.ApprovedByEvaluator], title: translateFn(SuttStatus.ApprovedByEvaluator) },
      { statuses: [SuttStatus.ApprovedByCoordinator], title: translateFn(SuttStatus.ApprovedByCoordinator) },
      { statuses: [SuttStatus.ApprovedByKasubdit], title: translateFn(SuttStatus.ApprovedByKasubdit) },
      { statuses: [SuttStatus.ApprovedByDirektur], title: translateFn(SuttStatus.ApprovedByDirektur) },
      { statuses: [SuttStatus.ApprovedByKabagHukum], title: translateFn(SuttStatus.ApprovedByKabagHukum) },
      { statuses: [SuttStatus.ApprovedBySesdit], title: translateFn(SuttStatus.ApprovedBySesdit) },
      { statuses: [SuttStatus.ApprovedByDirjen], title: translateFn(SuttStatus.ApprovedByDirjen) },
      { statuses: [SuttStatus.BillingGenerated], title: translateFn(SuttStatus.BillingGenerated) },
      { statuses: [SuttStatus.InvoiceGenerated], title: translateFn(SuttStatus.InvoiceGenerated) },
    ],
  }

  return config[layananType];
};