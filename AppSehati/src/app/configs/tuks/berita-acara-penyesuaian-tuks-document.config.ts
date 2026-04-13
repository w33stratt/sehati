import { BeritaAcaraPenyesuaianTuksDocument } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksDocument";
import { BeritaAcaraPenyesuaianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPenyesuaianTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPenyesuaianTuksService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPenyesuaianTuksDocumentConfigurations(
  service: BeritaAcaraPenyesuaianTuksService,
  documents: BeritaAcaraPenyesuaianTuksDocument[] = [],
  includes: BeritaAcaraPenyesuaianTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPenyesuaianTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Pernyataan Terminal Khusus Telah Beroperasi Sebelum Berlakunya PM 20 Tahun 2017',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.SuratPernyataanTerminalKhususTelahBeroperasiSebelumBerlakunyaPM20,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Pernyataan Memiliki Legalitas Berdasarkan Ketentuan PM20',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTuksDocumentType.SuratPernyataanMemilikiLegalitasBerdasarkanKetentuanPM20,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPenyesuaianTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPenyesuaianTuksDocumentTypesForCompany(): BeritaAcaraPenyesuaianTuksDocumentType[] {
  return [
    BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPerusahaan,
  ]
}

export function getAllBeritaAcaraPenyesuaianTuksDocumentTypes(): BeritaAcaraPenyesuaianTuksDocumentType[] {
  return [
    BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasDisnav,
    BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPenyesuaianTuksDocumentType.SuratIjin,
    BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPerusahaan,
    BeritaAcaraPenyesuaianTuksDocumentType.SuratPernyataanTerminalKhususTelahBeroperasiSebelumBerlakunyaPM20,
    BeritaAcaraPenyesuaianTuksDocumentType.SuratPernyataanMemilikiLegalitasBerdasarkanKetentuanPM20,
  ]
}

export enum BeritaAcaraPenyesuaianTuksDocumentTypeEnabledProperties {
  None = 0,
  SuratTugasPenyelenggaraPelabuhan = 1,
  SuratTugasDisnav = 2,
  DokumenLampiranPenyelenggaraPelabuhan = 16,
  DokumenLampiranDisnav = 32,
  SuratIjin = 64,
  SuratPernyataanTerminalKhususTelahBeroperasiSebelumBerlakunyaPM20 = 128,
  SuratPernyataanMemilikLegalitasBerdasarkanKetentuanPM20 = 256,
  Lainnya = 512,
}