import { BeritaAcaraPengoperasianTersusDocument } from "@app/core/models/gen/beritaAcaraPengoperasianTersusDocument";
import { BeritaAcaraPengoperasianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPengoperasianTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPengoperasianTersusService } from "@app/core/services/sehati/beritaAcaraPengoperasianTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getBeritaAcaraPengoperasianTersusDocumentConfigurations(
  service: BeritaAcaraPengoperasianTersusService,
  documents: BeritaAcaraPengoperasianTersusDocument[] = [],
  includes: BeritaAcaraPengoperasianTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPengoperasianTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }    
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPengoperasianTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPengoperasianTersusDocumentTypes(): BeritaAcaraPengoperasianTersusDocumentType[] {
  return [
    BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPengoperasianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPengoperasianTersusDocumentType.SuratIjin,
    BeritaAcaraPengoperasianTersusDocumentType.SuratTugasPerusahaan,
  ]
}