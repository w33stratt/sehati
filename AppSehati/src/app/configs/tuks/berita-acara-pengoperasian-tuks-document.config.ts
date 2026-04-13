import { BeritaAcaraPengoperasianTuksDocument } from "@app/core/models/gen/beritaAcaraPengoperasianTuksDocument";
import { BeritaAcaraPengoperasianTuksDocumentType } from "@app/core/models/gen/beritaAcaraPengoperasianTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPengoperasianTuksService } from "@app/core/services/sehati/beritaAcaraPengoperasianTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPengoperasianTuksDocumentConfigurations(
  service: BeritaAcaraPengoperasianTuksService,
  documents: BeritaAcaraPengoperasianTuksDocument[] = [],
  includes: BeritaAcaraPengoperasianTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPengoperasianTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }    
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPengoperasianTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPengoperasianTuksDocumentTypes(): BeritaAcaraPengoperasianTuksDocumentType[] {
  return [
    BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPengoperasianTuksDocumentType.SuratIjin,
    BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPerusahaan,
  ]
}