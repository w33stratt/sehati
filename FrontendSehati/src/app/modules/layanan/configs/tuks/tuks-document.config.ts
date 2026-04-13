import { TuksDocument } from "@app/core/models/gen/tuksDocument";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { TuksService } from "@app/core/services/sehati/tuks.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { PenyesuaianTuksCategory } from "@app/core/models/gen/penyesuaianTuksCategory";

export function getTuksDocumentConfigurations(
  service: TuksService,
  documents: TuksDocument[] = [],
  includes: TuksDocumentType[] = []
): DocumentUploadConfiguration<TuksDocumentType>[] {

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
      documentType: TuksDocumentType.NibBerbasisResiko,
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
      documentType: TuksDocumentType.DokumenHakTanah,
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
      documentType: TuksDocumentType.IzinUsaha,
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
      documentType: TuksDocumentType.DokumenLingkunganHidup,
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
      documentType: TuksDocumentType.DokumenTeknis,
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
      documentType: TuksDocumentType.IzinSebelumnya,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumentasi Hasil Pembangunan Atau Pengembangan Tuks',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TuksDocumentType.DokumentasiHasilPembangunanAtauPengembanganTuks,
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
      documentType: TuksDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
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
      documentType: TuksDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Izin Tuks',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: TuksDocumentType.Izin,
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
      documentType: TuksDocumentType.PemindahanAset,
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
      documentType: TuksDocumentType.PerizinanUsahaDiterbitkanPemerintahPusatPemerintahDaerah,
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
      documentType: TuksDocumentType.AktaPerubahan,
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
      documentType: TuksDocumentType.SKGarisPantai,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Pendukung Tuks',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Description | DocumentInfoType.Date | DocumentInfoType.Issuer,
      uploadType: UploadType.Document,
      documentType: TuksDocumentType.Lainnya,
      isRequired: false,
      multiple: true,
      canAdd: true,
      canRemove: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<TuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllTuksDocumentTypes(): TuksDocumentType[] {
  return [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.DokumenTeknis,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForPengoperasian(): TuksDocumentType[] {
  return [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.IzinSebelumnya,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.DokumentasiHasilPembangunanAtauPengembanganTuks,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForPengembangan(): TuksDocumentType[] {
  return [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.DokumenTeknis,
    TuksDocumentType.IzinSebelumnya,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForPerpanjanganPengoperasian(): TuksDocumentType[] {
  return [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.IzinSebelumnya,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForPerpanjanganPembangunan(): TuksDocumentType[] {
  return [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.IzinSebelumnya,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForPerpanjanganPengembangan(): TuksDocumentType[] {
  return [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.IzinSebelumnya,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForPenyesuaian(category: PenyesuaianTuksCategory): TuksDocumentType[] {
  let result = [
    TuksDocumentType.DokumenHakTanah,
    TuksDocumentType.IzinSebelumnya,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.BuktiPelunasanPembayaranPnbpPenggunaanPerairan,     
    TuksDocumentType.Lainnya,
  ];

  if (category & PenyesuaianTuksCategory.PemindahanAset) {
    result.push(TuksDocumentType.PemindahanAset);
  }

  if (category & PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12) {
    result.push(TuksDocumentType.PerizinanUsahaDiterbitkanPemerintahPusatPemerintahDaerah);
  }

  if (category & PenyesuaianTuksCategory.PerubahanNama) {
    result.push(TuksDocumentType.AktaPerubahan);
  }

  if (category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) {
    result.push(TuksDocumentType.SKGarisPantai);
  }

  return result;
}

export function getAllTuksDocumentTypesForTemporary(): TuksDocumentType[] {
  return [
    TuksDocumentType.Izin,
  ];
}