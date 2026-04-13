import { BeritaAcaraPembangunanTuksDocument } from "@app/core/models/gen/beritaAcaraPembangunanTuksDocument";
import { BeritaAcaraPembangunanTuksDocumentType } from "@app/core/models/gen/beritaAcaraPembangunanTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPembangunanTuksService } from "@app/core/services/sehati/beritaAcaraPembangunanTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getBeritaAcaraPembangunanTuksDocumentConfigurations(
  service: BeritaAcaraPembangunanTuksService,
  documents: BeritaAcaraPembangunanTuksDocument[] = [],
  includes: BeritaAcaraPembangunanTuksDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPembangunanTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTuksDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTuksDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Dokumen Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTuksDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTuksDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }   
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPembangunanTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPembangunanTuksDocumentTypes(): BeritaAcaraPembangunanTuksDocumentType[] {
  return [
    BeritaAcaraPembangunanTuksDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPembangunanTuksDocumentType.SuratTugasDisnav,
    BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPembangunanTuksDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPembangunanTuksDocumentType.SuratIjin,
    BeritaAcaraPembangunanTuksDocumentType.SuratTugasPerusahaan
  ]
}