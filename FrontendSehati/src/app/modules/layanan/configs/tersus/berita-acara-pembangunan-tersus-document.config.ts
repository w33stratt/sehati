import { BeritaAcaraPembangunanTersusDocument } from "@app/core/models/gen/beritaAcaraPembangunanTersusDocument";
import { BeritaAcaraPembangunanTersusDocumentType } from "@app/core/models/gen/beritaAcaraPembangunanTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPembangunanTersusService } from "@app/core/services/sehati/beritaAcaraPembangunanTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getBeritaAcaraPembangunanTersusDocumentConfigurations(
  service: BeritaAcaraPembangunanTersusService,
  documents: BeritaAcaraPembangunanTersusDocument[] = [],
  includes: BeritaAcaraPembangunanTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPembangunanTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTersusDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTersusDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPembangunanTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPembangunanTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }   
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPembangunanTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPembangunanTersusDocumentTypes(): BeritaAcaraPembangunanTersusDocumentType[] {
  return [
    BeritaAcaraPembangunanTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPembangunanTersusDocumentType.SuratTugasDisnav,
    BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPembangunanTersusDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPembangunanTersusDocumentType.SuratIjin,
    BeritaAcaraPembangunanTersusDocumentType.SuratTugasPerusahaan
  ]
}