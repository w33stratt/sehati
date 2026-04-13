import { BeritaAcaraPerpanjanganPengoperasianTersusDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusDocument";
import { BeritaAcaraPerpanjanganPengoperasianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPerpanjanganPengoperasianTersusService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengoperasianTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getBeritaAcaraPerpanjanganPengoperasianTersusDocumentConfigurations(
  service: BeritaAcaraPerpanjanganPengoperasianTersusService,
  documents: BeritaAcaraPerpanjanganPengoperasianTersusDocument[] = [],
  includes: BeritaAcaraPerpanjanganPengoperasianTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengoperasianTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }      
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPerpanjanganPengoperasianTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPerpanjanganPengoperasianTersusDocumentTypes(): BeritaAcaraPerpanjanganPengoperasianTersusDocumentType[] {
  return [
    BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratIjin,
    BeritaAcaraPerpanjanganPengoperasianTersusDocumentType.SuratTugasPerusahaan,
  ]
}