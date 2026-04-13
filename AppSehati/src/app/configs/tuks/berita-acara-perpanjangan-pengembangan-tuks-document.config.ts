import { BeritaAcaraPerpanjanganPengembanganTuksDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksDocument";
import { BeritaAcaraPerpanjanganPengembanganTuksDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPerpanjanganPengembanganTuksService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPerpanjanganPengembanganTuksDocumentConfigurations(
  service: BeritaAcaraPerpanjanganPengembanganTuksService,
  documents: BeritaAcaraPerpanjanganPengembanganTuksDocument[] = [],
  includes: BeritaAcaraPerpanjanganPengembanganTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTuksDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTuksDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPerpanjanganPengembanganTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPerpanjanganPengembanganTuksDocumentTypes(): BeritaAcaraPerpanjanganPengembanganTuksDocumentType[] {
  return [
    BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasDisnav,
    BeritaAcaraPerpanjanganPengembanganTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengembanganTuksDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratIjin,
    BeritaAcaraPerpanjanganPengembanganTuksDocumentType.SuratTugasPerusahaan
  ]
}