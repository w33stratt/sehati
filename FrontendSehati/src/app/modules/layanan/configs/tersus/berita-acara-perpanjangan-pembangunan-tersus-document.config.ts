import { BeritaAcaraPerpanjanganPembangunanTersusDocument } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusDocument";
import { BeritaAcaraPerpanjanganPembangunanTersusDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPerpanjanganPembangunanTersusService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPembangunanTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getBeritaAcaraPerpanjanganPembangunanTersusDocumentConfigurations(
  service: BeritaAcaraPerpanjanganPembangunanTersusService,
  documents: BeritaAcaraPerpanjanganPembangunanTersusDocument[] = [],
  includes: BeritaAcaraPerpanjanganPembangunanTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPerpanjanganPembangunanTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPerpanjanganPembangunanTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPerpanjanganPembangunanTersusDocumentTypes(): BeritaAcaraPerpanjanganPembangunanTersusDocumentType[] {
  return [
    BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasDisnav,
    BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPerpanjanganPembangunanTersusDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratIjin,
    BeritaAcaraPerpanjanganPembangunanTersusDocumentType.SuratTugasPerusahaan
  ]
}