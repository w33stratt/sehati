import { BeritaAcaraPerpanjanganPembangunanTuksDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksDocument";
import { BeritaAcaraPerpanjanganPembangunanTuksDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPerpanjanganPembangunanTuksService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPerpanjanganPembangunanTuksDocumentConfigurations(
  service: BeritaAcaraPerpanjanganPembangunanTuksService,
  documents: BeritaAcaraPerpanjanganPembangunanTuksDocument[] = [],
  includes: BeritaAcaraPerpanjanganPembangunanTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTuksDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTuksDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPerpanjanganPembangunanTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPerpanjanganPembangunanTuksDocumentTypes(): BeritaAcaraPerpanjanganPembangunanTuksDocumentType[] {
  return [
    BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasDisnav,
    BeritaAcaraPerpanjanganPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPembangunanTuksDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratIjin,
    BeritaAcaraPerpanjanganPembangunanTuksDocumentType.SuratTugasPerusahaan
  ]
}