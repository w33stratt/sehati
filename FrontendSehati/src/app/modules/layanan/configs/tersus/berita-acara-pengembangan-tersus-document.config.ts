import { BeritaAcaraPengembanganTersusDocument } from "@app/core/models/gen/beritaAcaraPengembanganTersusDocument";
import { BeritaAcaraPengembanganTersusDocumentType } from "@app/core/models/gen/beritaAcaraPengembanganTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPengembanganTersusService } from "@app/core/services/sehati/beritaAcaraPengembanganTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getBeritaAcaraPengembanganTersusDocumentConfigurations(
  service: BeritaAcaraPengembanganTersusService,
  documents: BeritaAcaraPengembanganTersusDocument[] = [],
  includes: BeritaAcaraPengembanganTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPengembanganTersusDocumentType>[] {

  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Bukti Pelunasan PNBP Penggunaan Perairan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.BuktiPelunasanPnbpPenggunaanPerairan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.BuktiPelunasanPnbpPenggunaanPerairan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Perizinan berusaha pengoperasian Terminal Khusus',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.IzinOperasiTersus),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.IzinOperasiTersus,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Laporan Pengelolaan dan Pemantauan Lingkungan Hidup Operasional Tersus Periode Terakhir',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.LaporanPengelolaanDanPemantauanLingkunganHidup),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.LaporanPengelolaanDanPemantauanLingkunganHidup,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    ,
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPengembanganTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengembanganTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }   
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPengembanganTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPengembanganTersusDocumentTypes(): BeritaAcaraPengembanganTersusDocumentType[] {
  return [
    BeritaAcaraPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPengembanganTersusDocumentType.SuratTugasDisnav,   
    BeritaAcaraPengembanganTersusDocumentType.BuktiPelunasanPnbpPenggunaanPerairan,
    BeritaAcaraPengembanganTersusDocumentType.IzinOperasiTersus,
    BeritaAcaraPengembanganTersusDocumentType.LaporanPengelolaanDanPemantauanLingkunganHidup,
    BeritaAcaraPengembanganTersusDocumentType.SuratIjin,
    BeritaAcaraPengembanganTersusDocumentType.SuratTugasPerusahaan,
  ];
}