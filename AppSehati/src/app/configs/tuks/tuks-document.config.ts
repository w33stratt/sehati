import { TuksDocument } from "@app/core/models/gen/tuksDocument";
import { TuksDocumentType } from "@app/core/models/gen/tuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { TuksService } from "@app/core/services/sehati/tuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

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
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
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
    TuksDocumentType.DokumenTeknis,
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
    TuksDocumentType.DokumenTeknis,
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
    TuksDocumentType.DokumenTeknis,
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
    TuksDocumentType.DokumenTeknis,
    TuksDocumentType.NibBerbasisResiko,
    TuksDocumentType.IzinUsaha,
    TuksDocumentType.DokumenLingkunganHidup,
    TuksDocumentType.SuratPenyataanKesanggupanPenyelesaianPembangunanDanKurvaS,
    TuksDocumentType.Lainnya,
  ];
}

export function getAllTuksDocumentTypesForTemporary(): TuksDocumentType[] {
  return [
    TuksDocumentType.Izin,
  ];
}