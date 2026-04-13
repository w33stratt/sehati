import { BeritaAcaraPengembanganTuksDocument } from "@app/core/models/gen/beritaAcaraPengembanganTuksDocument";
import { BeritaAcaraPengembanganTuksDocumentType } from "@app/core/models/gen/beritaAcaraPengembanganTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPengembanganTuksService } from "@app/core/services/sehati/beritaAcaraPengembanganTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPengembanganTuksDocumentConfigurations(
  service: BeritaAcaraPengembanganTuksService,
  documents: BeritaAcaraPengembanganTuksDocument[] = [],
  includes: BeritaAcaraPengembanganTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPengembanganTuksDocumentType>[] {

  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Bukti Pelunasan PNBP Penggunaan Perairan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.BuktiPelunasanPnbpPenggunaanPerairan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.BuktiPelunasanPnbpPenggunaanPerairan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Perizinan berusaha pengoperasian Terminal Khusus',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.IzinOperasiTuks),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.IzinOperasiTuks,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Laporan Pengelolaan dan Pemantauan Lingkungan Hidup Operasional Tuks Periode Terakhir',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.LaporanPengelolaanDanPemantauanLingkunganHidup),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.LaporanPengelolaanDanPemantauanLingkunganHidup,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    ,
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }   
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPengembanganTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPengembanganTuksDocumentTypes(): BeritaAcaraPengembanganTuksDocumentType[] {
  return [
    BeritaAcaraPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPengembanganTuksDocumentType.SuratTugasDisnav,   
    BeritaAcaraPengembanganTuksDocumentType.BuktiPelunasanPnbpPenggunaanPerairan,
    BeritaAcaraPengembanganTuksDocumentType.IzinOperasiTuks,
    BeritaAcaraPengembanganTuksDocumentType.LaporanPengelolaanDanPemantauanLingkunganHidup,
    BeritaAcaraPengembanganTuksDocumentType.SuratIjin,
    BeritaAcaraPengembanganTuksDocumentType.SuratTugasPerusahaan,
  ];
}