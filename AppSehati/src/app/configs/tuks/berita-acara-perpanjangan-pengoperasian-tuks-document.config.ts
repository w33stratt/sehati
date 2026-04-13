import { BeritaAcaraPerpanjanganPengoperasianTuksDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocument";
import { BeritaAcaraPerpanjanganPengoperasianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPerpanjanganPengoperasianTuksDocumentConfigurations(
  service: BeritaAcaraPerpanjanganPengoperasianTuksService,
  documents: BeritaAcaraPerpanjanganPengoperasianTuksDocument[] = [],
  includes: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }      
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPerpanjanganPengoperasianTuksDocumentTypes(): BeritaAcaraPerpanjanganPengoperasianTuksDocumentType[] {
  return [
    BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratIjin,
    BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPerusahaan,
  ]
}