import { TersusDocument } from "@app/core/models/gen/tersusDocument";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { PenyesuaianTersusCategory } from "@app/core/models/gen/penyesuaianTersusCategory";

export function getTersusDocumentConfigurations(
  service: TersusService,
  documents: TersusDocument[] = [],
  includes: TersusDocumentType[] = []
): DocumentUploadConfiguration<TersusDocumentType>[] {

  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Nomor Induk Berusaha (NIB) Berbasis Risiko',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.NibBerbasisResiko,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Bukti Penguasaan Tanah',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date | DocumentInfoType.Issuer | DocumentInfoType.Description | DocumentInfoType.ExpiredDate,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.DokumenHakTanah,
      isRequired: true,
      multiple: true,
      canAdd: true,
      canRemove: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Izin Usaha Pokok yang Masih Berlaku',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date | DocumentInfoType.Issuer | DocumentInfoType.Description | DocumentInfoType.ExpiredDate,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.IzinUsaha,
      isRequired: true,
      multiple: true,
      canAdd: true,
      canRemove: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },    
    {
      title: 'Dokumen Persetujuan Lingkungan Hidup',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date | DocumentInfoType.Issuer | DocumentInfoType.Description | DocumentInfoType.ExpiredDate,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.DokumenLingkunganHidup,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Teknis',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.DokumenTeknis,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Izin Sebelumnya',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date | DocumentInfoType.Issuer | DocumentInfoType.Description | DocumentInfoType.ExpiredDate,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.IzinSebelumnya,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumentasi Hasil Pembangunan Atau Pengembangan Tersus',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.DokumentasiHasilPembangunanAtauPengembanganTersus,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Pernyataan Kesanggupan Penyelesaian Pembangunan dan Kurva S',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Description | DocumentInfoType.Date | DocumentInfoType.Issuer,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Bukti Pelunasan Pembayaran PNBP Penggunaan Perairan',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Izin Tersus',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.Izin,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Akta pengalihan aset dari pengelola lama kepada yang baru atau dokumen lainya yang membuktikan adanya pengalihan aset dan pengalihan pengelolaan terhadap Terminal Khusus',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date | DocumentInfoType.Issuer | DocumentInfoType.Description,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.PemindahanAset,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Perizinan Usaha yang diterbitkan oleh Pemerintah Pusat dan Pemerintah Daerah',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.PerizinanUsahaDiterbitkanPemerintahPusatPemerintahDaerah,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Akta Perubahan',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Description | DocumentInfoType.Date | DocumentInfoType.Issuer,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.AktaPerubahan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'SK Garis Pantai',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date | DocumentInfoType.Issuer,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.SKGarisPantai,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Pendukung Tersus',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Description | DocumentInfoType.Date | DocumentInfoType.Issuer,
      uploadType: UploadType.Document,
      documentType: TersusDocumentType.Lainnya,
      isRequired: false,
      multiple: true,
      canAdd: true,
      canRemove: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<TersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllTersusDocumentTypes(): TersusDocumentType[] {
  return [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.DokumenTeknis,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForPengoperasian(): TersusDocumentType[] {
  return [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.IzinSebelumnya,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.DokumentasiHasilPembangunanAtauPengembanganTersus,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForPengembangan(): TersusDocumentType[] {
  return [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.DokumenTeknis,
    TersusDocumentType.IzinSebelumnya,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForPerpanjanganPengoperasian(): TersusDocumentType[] {
  return [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.IzinSebelumnya,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForPerpanjanganPembangunan(): TersusDocumentType[] {
  return [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.IzinSebelumnya,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForPerpanjanganPengembangan(): TersusDocumentType[] {
  return [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.IzinSebelumnya,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForPenyesuaian(category: PenyesuaianTersusCategory): TersusDocumentType[] {
  let result = [
    TersusDocumentType.DokumenHakTanah,
    TersusDocumentType.IzinSebelumnya,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,     
    TersusDocumentType.Lainnya,
  ];

  if (category & PenyesuaianTersusCategory.PemindahanAset) {
    result.push(TersusDocumentType.PemindahanAset);
  }

  if (category & PenyesuaianTersusCategory.MemilikiLegalitasSebelumBerlakunyaPm12) {
    result.push(TersusDocumentType.PerizinanUsahaDiterbitkanPemerintahPusatPemerintahDaerah);
  }

  if (category & PenyesuaianTersusCategory.PerubahanNama) {
    result.push(TersusDocumentType.AktaPerubahan);
  }

  if (category & PenyesuaianTersusCategory.GarisPantaiMenjadiTersus) {
    result.push(TersusDocumentType.SKGarisPantai);
  }

  return result;
}

export function getAllTersusDocumentTypesForTemporary(): TersusDocumentType[] {
  return [
    TersusDocumentType.Izin,
  ];
}