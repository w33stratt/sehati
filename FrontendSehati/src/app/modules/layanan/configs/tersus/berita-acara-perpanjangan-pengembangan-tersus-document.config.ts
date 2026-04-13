import { BeritaAcaraPerpanjanganPengembanganTersusDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusDocument";
import { BeritaAcaraPerpanjanganPengembanganTersusDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPerpanjanganPengembanganTersusService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations(
  service: BeritaAcaraPerpanjanganPengembanganTersusService,
  documents: BeritaAcaraPerpanjanganPengembanganTersusDocument[] = [],
  includes: BeritaAcaraPerpanjanganPengembanganTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPerpanjanganPengembanganTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPerpanjanganPengembanganTersusDocumentTypes(): BeritaAcaraPerpanjanganPengembanganTersusDocumentType[] {
  return [
    BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasDisnav,
    BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratIjin,
    BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPerusahaan
  ]
}