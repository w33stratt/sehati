import { TersusDocument } from "@app/core/models/gen/tersusDocument";
import { TersusDocumentType } from "@app/core/models/gen/tersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { TersusService } from "@app/core/services/sehati/tersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "./document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../helpers/document-config-filter";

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
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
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
    TersusDocumentType.DokumenTeknis,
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
    TersusDocumentType.DokumenTeknis,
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
    TersusDocumentType.DokumenTeknis,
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
    TersusDocumentType.DokumenTeknis,
    TersusDocumentType.NibBerbasisResiko,
    TersusDocumentType.IzinUsaha,
    TersusDocumentType.DokumenLingkunganHidup,
    TersusDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
    TersusDocumentType.Lainnya,
  ];
}

export function getAllTersusDocumentTypesForTemporary(): TersusDocumentType[] {
  return [
    TersusDocumentType.Izin,
  ];
}