import { BeritaAcaraPembangunanTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-pembangunan-tersus-status-translate.pipe";
import { LayananType } from "./gen/layananType";
import { groupBy } from "lodash-es";
import { BeritaAcaraPengembanganTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-pengembangan-tersus-status-translate.pipe";
import { BeritaAcaraPengoperasianTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-pengoperasian-tersus-status-translate.pipe";
import { BeritaAcaraPenyesuaianTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-penyesuaian-tersus-status-translate.pipe";
import { BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-perpanjangan-pembangunan-tersus-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-perpanjangan-pengembangan-tersus-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/ba-perpanjangan-pengoperasian-tersus-status-translate.pipe";
import { PerpanjanganPengembanganTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/perpanjangan-pengembangan-tersus-status-translate.pipe";
import { PembangunanTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/pembangunan-tersus-status-translate.pipe";
import { PengembanganTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/pengembangan-tersus-status-translate.pipe";
import { PengoperasianTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/pengoperasian-tersus-status-translate.pipe";
import { PenyesuaianTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/penyesuaian-tersus-status-translate.pipe";
import { PerpanjanganPembangunanTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/perpanjangan-pembangunan-tersus-status-translate.pipe";
import { PerpanjanganPengoperasianTersusStatusTranslatePipe } from "@app/modules/layanan/modules/tersus/pipes/perpanjangan-pengoperasian-tersus-status-translate.pipe";
import { BeritaAcaraPembangunanTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-pembangunan-tuks-status-translate.pipe";
import { BeritaAcaraPengembanganTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-pengembangan-tuks-status-translate.pipe";
import { BeritaAcaraPengoperasianTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-pengoperasian-tuks-status-translate.pipe";
import { BeritaAcaraPenyesuaianTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-penyesuaian-tuks-status-translate.pipe";
import { BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-perpanjangan-pembangunan-tuks-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-perpanjangan-pengembangan-tuks-status-translate.pipe";
import { BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/ba-perpanjangan-pengoperasian-tuks-status-translate.pipe";
import { PembangunanTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/pembangunan-tuks-status-translate.pipe";
import { PengembanganTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/pengembangan-tuks-status-translate.pipe";
import { PengoperasianTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/pengoperasian-tuks-status-translate.pipe";
import { PenyesuaianTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/penyesuaian-tuks-status-translate.pipe";
import { PerpanjanganPembangunanTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/perpanjangan-pembangunan-tuks-status-translate.pipe";
import { PerpanjanganPengembanganTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/perpanjangan-pengembangan-tuks-status-translate.pipe";
import { PerpanjanganPengoperasianTuksStatusTranslatePipe } from "@app/modules/layanan/modules/tuks/pipes/perpanjangan-pengoperasian-tuks-status-translate.pipe";
import { TranslateSalvageStatusPipe } from "@app/modules/layanan/modules/pba/pipes/translate-salvage-status.pipe";
import { TranslateKerjaKerukStatusPipe } from "@app/modules/layanan/modules/keruk/pipes/kerja-keruk/translate-kerja-keruk-status.pipe";
import { TranslateKerukDanReklamasiStatusPipe } from "@app/modules/layanan/modules/keruk/pipes/keruk-dan-reklamasi/translate-keruk-dan-reklamasi-status.pipe";
import { TranslateKerjaReklamasiStatusPipe } from "@app/modules/layanan/modules/keruk/pipes/kerja-reklamasi/translate-kerja-reklamasi-status.pipe";
import { TranslatePembangunanPerairanStatusPipe } from "@app/modules/layanan/modules/pba/pipes/translate-pembangunan-perairan-status.pipe";
import { TranslatePembongkaranInstalasiPerairanStatusPipe } from "@app/modules/layanan/modules/pba/pipes/translate-membongkar-bangunan-status.pipe";
import { TranslatePemanfaatanPerairanStatusPipe } from "@app/modules/layanan/modules/pba/pipes/translate-pemanfaatan-instalasi-perairan-status.pipe";
import { TranslateSuttStatusPipe } from "@app/modules/layanan/modules/pba/pipes/translate-sutt-status.pipe";
import { RsoStatusTranslatePipe } from "@app/modules/layanan/modules/rso/pipes/rso-status-translate.pipe";
import { EblankoStatusTranslatePipe } from "@app/modules/layanan/modules/eblanko/pipes/eblanko-status-translate.pipe";
import { TranslateSiukakStatusPipe } from "@app/modules/layanan/modules/siukak/pipes/translate-siukak-status.pipe";
import { PemanfaatanGarisPantaiStatusTranslatePipe } from "@app/modules/layanan/modules/garis-pantai/pipes/pemanfaatan-garis-pantai-status-translate.pipe";

export class LayananCategory {
  static readonly Tersus: string = 'tersus';
  static readonly Tuks: string = 'tuks';
  static readonly Kplp: string = 'kplp';
  static readonly Kepelabuhanan: string = 'kepelabuhanan';
  static readonly PerkapalanKelautan: string = 'perkapalan-kelautan';
  static readonly Keuangan: string = 'keuangan';
  static readonly LainLain: string = 'lain-lain';
}

export interface LayananCategoryConfig {
  id: number;
  color?: string; // Optional, as not all categories have this property
  category: string;
  name: string;
  totalServices: number;
  picUrl: string;
  layananTypeConfigs: LayananTypeConfig[];
}

export interface LayananTypeConfig {
  label: string,
  value: number,
  hasChecklist?: boolean,
  hasOss?: boolean,
  hasRevenue?: boolean,
  pattern?: RegExp,
  menu?: string[],
  listUrl?: string,
  createUrl?: string,
  category?: string
}

export const LayananTypeConfigs: LayananTypeConfig[] = [
  // #region TERSUS
  {
    label: 'Berita Acara Pembangunan Tersus',
    value: LayananType.BaPembangunanTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/pembangunan\/berita-acara?.+/,
    menu: ['layanan', 'baPembangunanTersus'],
    listUrl: '/layanan/tersus/pembangunan/berita-acara',
    createUrl: '/layanan/tersus/pembangunan/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Pembangunan Tersus',
    value: LayananType.PembangunanTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/pembangunan\/permit?.+/,
    menu: ['layanan', 'pembangunanTersus'],
    listUrl: '/layanan/tersus/pembangunan/permit',
    category: LayananCategory.Tersus
  },
  {
    label: 'Berita Acara Pengembangan Tersus',
    value: LayananType.BaPengembanganTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/pengembangan\/berita-acara?.+/,
    menu: ['layanan', 'baPengembanganTersus'],
    listUrl: '/layanan/tersus/pengembangan/berita-acara',
    createUrl: '/layanan/tersus/pengembangan/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Pengembangan Tersus',
    value: LayananType.PengembanganTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/pengembangan\/permit?.+/,
    menu: ['layanan', 'pengembanganTersus'],
    listUrl: '/layanan/tersus/pengembangan/permit',
    category: LayananCategory.Tersus
  },
  {
    label: 'Berita Acara Pengoperasian Tersus',
    value: LayananType.BaPengoperasianTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/pengoperasian\/berita-acara?.+/,
    menu: ['layanan', 'baPengoperasianTersus'],
    listUrl: '/layanan/tersus/pengoperasian/berita-acara',
    createUrl: '/layanan/tersus/pengoperasian/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Pengoperasian Tersus',
    value: LayananType.PengoperasianTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/pengoperasian\/permit?.+/,
    menu: ['layanan', 'pengoperasianTersus'],
    listUrl: '/layanan/tersus/pengoperasian/permit',
    category: LayananCategory.Tersus
  },
  {
    label: 'Berita Acara Perpanjangan Pengoperasian Tersus',
    value: LayananType.BaPerpanjanganPengoperasianTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/perpanjangan\/pengoperasian\/berita-acara?.+/,
    menu: ['layanan', 'baPerpanjanganPengoperasianTersus'],
    listUrl: '/layanan/tersus/perpanjangan/pengoperasian/berita-acara',
    createUrl: '/layanan/tersus/perpanjangan/pengoperasian/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Perpanjangan Pengoperasian Tersus',
    value: LayananType.PerpanjanganPengoperasianTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/perpanjangan\/pengoperasian\/permit?.+/,
    menu: ['layanan', 'perpanjanganPengoperasianTersus'],
    listUrl: '/layanan/tersus/perpanjangan/pengoperasian/permit',
    category: LayananCategory.Tersus
  },
  {
    label: 'Berita Acara Perpanjangan Pembangunan Tersus',
    value: LayananType.BaPerpanjanganPembangunanTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/perpanjangan\/pembangunan\/berita-acara?.+/,
    menu: ['layanan', 'baPerpanjanganPembangunanTersus'],
    listUrl: '/layanan/tersus/perpanjangan/pembangunan/berita-acara',
    createUrl: '/layanan/tersus/perpanjangan/pembangunan/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Perpanjangan Pembangunan Tersus',
    value: LayananType.PerpanjanganPembangunanTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/perpanjangan\/pembangunan\/permit?.+/,
    menu: ['layanan', 'perpanjanganPembangunanTersus'],
    listUrl: '/layanan/tersus/perpanjangan/pembangunan/permit',
    category: LayananCategory.Tersus
  },
  {
    label: 'Berita Acara Perpanjangan Pengembangan Tersus',
    value: LayananType.BaPerpanjanganPengembanganTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/perpanjangan\/pengembangan\/berita-acara?.+/,
    menu: ['layanan', 'baPerpanjanganPengembanganTersus'],
    listUrl: '/layanan/tersus/perpanjangan/pengembangan/berita-acara',
    createUrl: '/layanan/tersus/perpanjangan/pengembangan/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Perpanjangan Pengembangan Tersus',
    value: LayananType.PerpanjanganPengembanganTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/perpanjangan\/pengembangan\/permit?.+/,
    menu: ['layanan', 'perpanjanganPengembanganTersus'],
    listUrl: '/layanan/tersus/perpanjangan/pengembangan/permit',
    category: LayananCategory.Tersus
  },
  {
    label: 'Berita Acara Penyesuaian Tersus',
    value: LayananType.BaPenyesuaianTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/penyesuaian\/berita-acara?.+/,
    menu: ['layanan', 'baPenyesuaianTersus'],
    listUrl: '/layanan/tersus/penyesuaian/berita-acara',
    createUrl: '/layanan/tersus/penyesuaian/berita-acara/create',
    category: LayananCategory.Tersus
  },
  {
    label: 'Penyesuaian Tersus',
    value: LayananType.PenyesuaianTersus,
    hasChecklist: true,
    pattern: /\/layanan\/tersus\/penyesuaian\/permit?.+/,
    menu: ['layanan', 'penyesuaianTersus'],
    listUrl: '/layanan/tersus/penyesuaian/permit',
    category: LayananCategory.Tersus
  },
  // #endregion

  // #region TUKS
  {
    label: 'Berita Acara Pembangunan Tuks',
    value: LayananType.BaPembangunanTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/pembangunan\/berita-acara?.+/,
    menu: ['layanan', 'baPembangunanTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/pembangunan/berita-acara',
    createUrl: '/layanan/tuks/pembangunan/berita-acara/create',
  },
  {
    label: 'Pembangunan Tuks',
    value: LayananType.PembangunanTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/pembangunan\/permit?.+/,
    menu: ['layanan', 'pembangunanTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/pembangunan/permit',
  },
  {
    label: 'Berita Acara Pengembangan Tuks',
    value: LayananType.BaPengembanganTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/pengembangan\/berita-acara?.+/,
    menu: ['layanan', 'baPengembanganTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/pengembangan/berita-acara',
    createUrl: '/layanan/tuks/pengembangan/berita-acara/create',
  },
  {
    label: 'Pengembangan Tuks',
    value: LayananType.PengembanganTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/pengembangan\/permit?.+/,
    menu: ['layanan', 'pengembanganTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/pengembangan/permit',
  },
  {
    label: 'Berita Acara Pengoperasian Tuks',
    value: LayananType.BaPengoperasianTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/pengoperasian\/berita-acara?.+/,
    menu: ['layanan', 'baPengoperasianTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/pengoperasian/berita-acara',
    createUrl: '/layanan/tuks/pengoperasian/berita-acara/create',
  },
  {
    label: 'Pengoperasian Tuks',
    value: LayananType.PengoperasianTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/pengoperasian\/permit?.+/,
    menu: ['layanan', 'pengoperasianTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/pengoperasian/permit',
  },
  {
    label: 'Berita Acara Perpanjangan Pengoperasian Tuks',
    value: LayananType.BaPerpanjanganPengoperasianTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/perpanjangan\/pengoperasian\/berita-acara?.+/,
    menu: ['layanan', 'baPerpanjanganPengoperasianTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/perpanjangan/pengoperasian/berita-acara',
    createUrl: '/layanan/tuks/perpanjangan/pengoperasian/berita-acara/create',
  },
  {
    label: 'Perpanjangan Pengoperasian Tuks',
    value: LayananType.PerpanjanganPengoperasianTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/perpanjangan\/pengoperasian\/permit?.+/,
    menu: ['layanan', 'perpanjanganPengoperasianTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/perpanjangan/pengoperasian/permit',
  },
  {
    label: 'Berita Acara Perpanjangan Pembangunan Tuks',
    value: LayananType.BaPerpanjanganPembangunanTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/perpanjangan\/pembangunan\/berita-acara?.+/,
    menu: ['layanan', 'baPerpanjanganPembangunanTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/perpanjangan/pembangunan/berita-acara',
    createUrl: '/layanan/tuks/perpanjangan/pembangunan/berita-acara/create',
  },
  {
    label: 'Perpanjangan Pembangunan Tuks',
    value: LayananType.PerpanjanganPembangunanTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/perpanjangan\/pembangunan\/permit?.+/,
    menu: ['layanan', 'perpanjanganPembangunanTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/perpanjangan/pembangunan/permit',
  },
  {
    label: 'Berita Acara Perpanjangan Pengembangan Tuks',
    value: LayananType.BaPerpanjanganPengembanganTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/perpanjangan\/pengembangan\/berita-acara?.+/,
    menu: ['layanan', 'baPerpanjanganPengembanganTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/perpanjangan/pengembangan/berita-acara',
    createUrl: '/layanan/tuks/perpanjangan/pengembangan/berita-acara/create',
  },
  {
    label: 'Perpanjangan Pengembangan Tuks',
    value: LayananType.PerpanjanganPengembanganTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/perpanjangan\/pengembangan\/permit?.+/,
    menu: ['layanan', 'perpanjanganPengembanganTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/perpanjangan/pengembangan/permit',
  },
  {
    label: 'Berita Acara Penyesuaian Tuks',
    value: LayananType.BaPenyesuaianTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/penyesuaian\/berita-acara?.+/,
    menu: ['layanan', 'baPenyesuaianTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/penyesuaian/berita-acara',
    createUrl: '/layanan/tuks/penyesuaian/berita-acara/create',
  },
  {
    label: 'Penyesuaian Tuks',
    value: LayananType.PenyesuaianTuks,
    hasChecklist: true,
    pattern: /\/layanan\/tuks\/penyesuaian\/permit?.+/,
    menu: ['layanan', 'penyesuaianTuks'],
    category: LayananCategory.Tuks,
    listUrl: '/layanan/tuks/penyesuaian/permit',
  },
  // #endregion

  // #region PBA
  {
    label: 'Izin Membangun Bangunan Instalasi di Perairan',
    value: LayananType.PembangunanInstalasiPerairan,
    hasChecklist: true,
    pattern: /\/layanan\/pba\/membangun-bangunan-instalasi-perairan?.+/,
    menu: ['layanan', 'pembangunanInstalasiPerairan'],
    category: LayananCategory.Kplp,
    listUrl: '/layanan/pba/membangun-bangunan-instalasi-perairan',
  },
  {
    label: 'Izin Membongkar Bangunan dan atau Instalasi',
    value: LayananType.PembongkaranInstalasiPerairan,
    hasChecklist: true,
    pattern: /\/layanan\/pba\/pembongkaran-instalasi-perairan?.+/,
    menu: ['layanan', 'pembongkaranInstalasiPerairan'],
    category: LayananCategory.Kplp,
    listUrl: '/layanan/pba/pembongkaran-instalasi-perairan',
  },
  {
    label: 'Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan atau Instalasi',
    value: LayananType.PemanfaatanInstalasiPerairan,
    hasChecklist: true,
    pattern: /\/layanan\/pba\/pemanfaatan-instalasi-perairan?.+/,
    menu: ['layanan', 'pemanfaatanInstalasiPerairan'],
    category: LayananCategory.Kplp,
    listUrl: '/layanan/pba/pemanfaatan-instalasi-perairan',
  },
  {
    label: 'Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan diatas Perairan',
    value: LayananType.Sutt,
    hasChecklist: true,
    pattern: /\/layanan\/pba\/sutt?.+/,
    menu: ['layanan', 'sutt'],
    category: LayananCategory.Kplp,
    listUrl: '/layanan/pba/sutt',
  },
  {
    label: 'Sertifikat Standar Salvage dan Pekerjaan Bawah Air',
    value: LayananType.Salvage,
    hasChecklist: true,
    pattern: /\/layanan\/pba\/salvage?.+/,
    menu: ['layanan', 'salvagePba'],
    category: LayananCategory.Kplp,
    listUrl: '/layanan/pba/salvage',
  },
  // #endregion

  // #region KEPELABUHAN
  {
    label: 'Persetujuan Pekerjaan Pengerukan',
    value: LayananType.KerjaKeruk,
    hasChecklist: true,
    pattern: /\/layanan\/keruk\/kerja-keruk?.+/,
    menu: ['layanan', 'kerjaKeruk'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/keruk/kerja-keruk',
  },
  {
    label: 'Persetujuan Pekerjaan Reklamasi',
    value: LayananType.KerjaReklamasi,
    hasChecklist: true,
    pattern: /\/layanan\/keruk\/kerja-reklamasi?.+/,
    menu: ['layanan', 'kerjaReklamasi'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/keruk/kerja-reklamasi',
  },
  {
    label: 'Persetujuan Pekerjaan Pengerukan dan Reklamasi',
    value: LayananType.KerjaKerukReklamasi,
    hasChecklist: true,
    pattern: /\/layanan\/keruk\/keruk-dan-reklamasi?.+/,
    menu: ['layanan', 'kerukDanReklamasi'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/keruk/keruk-dan-reklamasi',
  },
  {
    label: 'Sertifikat Perpanjangan Kerja Keruk',
    value: LayananType.PerpanjanganKerjaKeruk,
    hasChecklist: true,
    pattern: /\/layanan\/keruk\/perpanjangan-kerja-keruk?.+/,
    menu: ['layanan', 'perpanjanganKerjaKeruk'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/keruk/perpanjangan-kerja-keruk',
  },
  {
    label: 'Sertifikat Perpanjangan Kerja Reklamasi',
    value: LayananType.PerpanjanganKerjaReklamasi,
    hasChecklist: true,
    pattern: /\/layanan\/keruk\/perpanjangan-kerja-reklamasi?.+/,
    menu: ['layanan', 'perpanjanganKerjaReklamasi'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/keruk/perpanjangan-kerja-reklamasi',
  },
  {
    label: 'Sertifikat Perpanjangan Kerja Keruk dan Reklamasi',
    value: LayananType.PerpanjanganKerjaKerukReklamasi,
    hasChecklist: true,
    pattern: /\/layanan\/keruk\/perpanjangan-keruk-dan-reklamasi?.+/,
    menu: ['layanan', 'perpanjanganKerukDanReklamasi'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/keruk/perpanjangan-keruk-dan-reklamasi',
  },
  // #endregion

  // SIUKAK
  {
    label: 'SIUKAK',
    value: LayananType.Siukak,
    hasChecklist: true,
    pattern: /\/layanan\/siukak?.+/,
    menu: ['layanan', 'siukak'],
    category: 'perkapalan-kelautan',
    listUrl: '/layanan/siukak/permit',
    createUrl: '/layanan/siukak/permit/create',
  },

  // GARIS PANTAI
  {
    label: 'Pemanfaatan Garis Pantai',
    value: LayananType.PemanfaatanGarisPantai,
    hasChecklist: true,
    pattern: /\/layanan\/garis-pantai?.+/,
    menu: ['layanan', 'garis-pantai'],
    category: LayananCategory.Kepelabuhanan,
    listUrl: '/layanan/garis-pantai/pemanfaatan',
    createUrl: '/layanan/garis-pantai/pemanfaatan/create',
  },

  // RSO
  {
    label: 'RSO (Recognized Security Organization)',
    value: LayananType.Rso,
    hasChecklist: true,
    pattern: /\/layanan\/rso?.+/,
    menu: ['layanan', 'rso'],
    category: LayananCategory.Kplp,
    listUrl: '/layanan/rso',
    createUrl: '/layanan/rso/create',
  },

  // e-blanko

  {
    label: 'E-Blanko',
    value: LayananType.Eblanko,
    hasChecklist: true,
    pattern: /\/layanan\/eblanko?.+/,
    menu: ['layanan', 'eblanko'],
    category: LayananCategory.Keuangan,
    listUrl: '/layanan/eblanko',
    createUrl: '/layanan/eblanko/create',
  },

  // lain-lain
  {
    label: 'Jadwal Keberangkatan Kapal',
    value: LayananType.PassengerVesselVoyage,
    hasChecklist: true,
    pattern: /\/layanan\/passenger-vessel-voyage?.+/,
    menu: ['layanan', 'passenger-vessel-voyage'],
    category: LayananCategory.LainLain,
    listUrl: '/layanan/passenger-vessel-voyage',
    createUrl: '/layanan/passenger-vessel-voyage/create',
  }
];

const groupedLayananTypeConfigByCategory = groupBy(LayananTypeConfigs, (config) => config.category);
export const LayananCategoryConfigs: LayananCategoryConfig[] = [
  {
    id: 1,
    color: 'blue',
    category: LayananCategory.Tersus,
    name: 'Tersus',
    totalServices: 15,
    picUrl: '/assets/images/background/bg-card-no-icon/tersus.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.Tersus],
  },
  {
    id: 2,
    color: 'green',
    category: LayananCategory.Tuks,
    name: 'TUKS',
    totalServices: 15,
    picUrl: '/assets/images/background/bg-card-no-icon/tuks.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.Tuks],
  },
  {
    id: 3,
    color: 'purple',
    category: LayananCategory.Kplp,
    name: 'Kesatuan Penjagaan Laut dan Pantai',
    totalServices: 6,
    picUrl: '/assets/images/background/bg-card-no-icon/kesatuan-penjagaan-laut-dan-pantai.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.Kplp],
  },
  {
    id: 4,
    color: 'orange',
    category: LayananCategory.Kepelabuhanan,
    name: 'Kepelabuhanan',
    totalServices: 7,
    picUrl: '/assets/images/background/bg-card-no-icon/kepelabuhanan.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.Kepelabuhanan],
  },
  {
    id: 5,
    color: 'magenta',
    category: LayananCategory.PerkapalanKelautan,
    name: 'Perkapalan dan Kelautan',
    totalServices: 1,
    picUrl: '/assets/images/background/bg-card-no-icon/perkapalan-dan-kelautan.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.PerkapalanKelautan],
  },
  {
    id: 6,
    color: 'cyan',
    category: LayananCategory.Keuangan,
    name: 'Keuangan',
    totalServices: 1,
    picUrl: '/assets/images/background/bg-card-no-icon/keuangan.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.Keuangan] ?? [],
  },
  {
    id: 7,
    color: 'yellow',
    category: LayananCategory.LainLain,
    name: 'Lain-lain',
    totalServices: 1,
    picUrl: '/assets/images/background/bg-card-no-icon/keuangan.webp',
    layananTypeConfigs: groupedLayananTypeConfigByCategory[LayananCategory.LainLain] ?? [],
  },
];

export interface LayananTypeTranslateConfig {
  [key: number]: (item: number) => string;
}

export const LayananTypeTranslateConfigs: LayananTypeTranslateConfig = {
  // TERSUS
  [LayananType.BaPembangunanTersus]: new BeritaAcaraPembangunanTersusStatusTranslatePipe().transform,
  [LayananType.BaPengembanganTersus]: new BeritaAcaraPengembanganTersusStatusTranslatePipe().transform,
  [LayananType.BaPengoperasianTersus]: new BeritaAcaraPengoperasianTersusStatusTranslatePipe().transform,
  [LayananType.BaPenyesuaianTersus]: new BeritaAcaraPenyesuaianTersusStatusTranslatePipe().transform,
  [LayananType.BaPerpanjanganPembangunanTersus]: new BeritaAcaraPerpanjanganPembangunanTersusStatusTranslatePipe().transform,
  [LayananType.BaPerpanjanganPengembanganTersus]: new BeritaAcaraPerpanjanganPengembanganTersusStatusTranslatePipe().transform,
  [LayananType.BaPerpanjanganPengoperasianTersus]: new BeritaAcaraPerpanjanganPengoperasianTersusStatusTranslatePipe().transform,

  [LayananType.PembangunanTersus]: new PembangunanTersusStatusTranslatePipe().transform,
  [LayananType.PengembanganTersus]: new PengembanganTersusStatusTranslatePipe().transform,
  [LayananType.PengoperasianTersus]: new PengoperasianTersusStatusTranslatePipe().transform,
  [LayananType.PenyesuaianTersus]: new PenyesuaianTersusStatusTranslatePipe().transform,
  [LayananType.PerpanjanganPembangunanTersus]: new PerpanjanganPembangunanTersusStatusTranslatePipe().transform,
  [LayananType.PerpanjanganPengembanganTersus]: new PerpanjanganPengembanganTersusStatusTranslatePipe().transform,
  [LayananType.PerpanjanganPengoperasianTersus]: new PerpanjanganPengoperasianTersusStatusTranslatePipe().transform,

  // TUKS
  [LayananType.BaPembangunanTuks]: new BeritaAcaraPembangunanTuksStatusTranslatePipe().transform,
  [LayananType.BaPengembanganTuks]: new BeritaAcaraPengembanganTuksStatusTranslatePipe().transform,
  [LayananType.BaPengoperasianTuks]: new BeritaAcaraPengoperasianTuksStatusTranslatePipe().transform,
  [LayananType.BaPenyesuaianTuks]: new BeritaAcaraPenyesuaianTuksStatusTranslatePipe().transform,
  [LayananType.BaPerpanjanganPembangunanTuks]: new BeritaAcaraPerpanjanganPembangunanTuksStatusTranslatePipe().transform,
  [LayananType.BaPerpanjanganPengembanganTuks]: new BeritaAcaraPerpanjanganPengembanganTuksStatusTranslatePipe().transform,
  [LayananType.BaPerpanjanganPengoperasianTuks]: new BeritaAcaraPerpanjanganPengoperasianTuksStatusTranslatePipe().transform,

  [LayananType.PembangunanTuks]: new PembangunanTuksStatusTranslatePipe().transform,
  [LayananType.PengembanganTuks]: new PengembanganTuksStatusTranslatePipe().transform,
  [LayananType.PengoperasianTuks]: new PengoperasianTuksStatusTranslatePipe().transform,
  [LayananType.PenyesuaianTuks]: new PenyesuaianTuksStatusTranslatePipe().transform,
  [LayananType.PerpanjanganPembangunanTuks]: new PerpanjanganPembangunanTuksStatusTranslatePipe().transform,
  [LayananType.PerpanjanganPengembanganTuks]: new PerpanjanganPengembanganTuksStatusTranslatePipe().transform,
  [LayananType.PerpanjanganPengoperasianTuks]: new PerpanjanganPengoperasianTuksStatusTranslatePipe().transform,

  // SIUKAK
  [LayananType.Siukak]: new TranslateSiukakStatusPipe().transform,

  // GARIS PANTAI
  [LayananType.PemanfaatanGarisPantai]: new PemanfaatanGarisPantaiStatusTranslatePipe().transform,

  // RSO
  [LayananType.Rso]: new RsoStatusTranslatePipe().transform,

  // KERUK DAN REKLAMASI
  [LayananType.KerjaKeruk]: new TranslateKerjaKerukStatusPipe().transform,
  [LayananType.KerjaReklamasi]: new TranslateKerjaReklamasiStatusPipe().transform,
  [LayananType.KerjaKerukReklamasi]: new TranslateKerukDanReklamasiStatusPipe().transform,
  [LayananType.PerpanjanganKerjaKeruk]: new TranslateKerjaKerukStatusPipe().transform,
  [LayananType.PerpanjanganKerjaReklamasi]: new TranslateKerjaReklamasiStatusPipe().transform,
  [LayananType.PerpanjanganKerjaKerukReklamasi]: new TranslateKerukDanReklamasiStatusPipe().transform,

  // PBA
  [LayananType.PembangunanInstalasiPerairan]: new TranslatePembangunanPerairanStatusPipe().transform,
  [LayananType.PembongkaranInstalasiPerairan]: new TranslatePembongkaranInstalasiPerairanStatusPipe().transform,
  [LayananType.PemanfaatanInstalasiPerairan]: new TranslatePemanfaatanPerairanStatusPipe().transform,
  [LayananType.Salvage]: new TranslateSalvageStatusPipe().transform,
  [LayananType.Sutt]: new TranslateSuttStatusPipe().transform,

  // E-BLANKO
  [LayananType.Eblanko]: new EblankoStatusTranslatePipe().transform,
}