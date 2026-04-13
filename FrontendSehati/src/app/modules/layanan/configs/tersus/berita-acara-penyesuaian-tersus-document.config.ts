import { BeritaAcaraPenyesuaianTersusDocument } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusDocument";
import { BeritaAcaraPenyesuaianTersusDocumentType } from "@app/core/models/gen/beritaAcaraPenyesuaianTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { BeritaAcaraPenyesuaianTersusService } from "@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { PenyesuaianTersusCategory } from "@app/core/models/gen/penyesuaianTersusCategory";

export function getBeritaAcaraPenyesuaianTersusDocumentConfigurations(
  service: BeritaAcaraPenyesuaianTersusService,
  documents: BeritaAcaraPenyesuaianTersusDocument[] = [],
  includes: BeritaAcaraPenyesuaianTersusDocumentType[] = []
): DocumentUploadConfiguration<BeritaAcaraPenyesuaianTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Tugas Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasDisnav,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Penyelenggara Pelabuhan',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Lampiran Distrik Navigasi',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranDisnav),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranDisnav,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    },
    {
      title: 'Surat Tugas Perusahaan',
      data: documents.find(e => e.type === BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPerusahaan),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.Number | DocumentInfoType.Date,
      uploadType: UploadType.Document,
      documentType: BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPerusahaan,
      isRequired: true,
      uploadFn: uploadFn,
      downloadFn: downloadFn
    }
  ];

  let newConfigs = filterDocumentUploadConfigurations<BeritaAcaraPenyesuaianTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllBeritaAcaraPenyesuaianTersusDocumentTypesForCompany(category: PenyesuaianTersusCategory): BeritaAcaraPenyesuaianTersusDocumentType[] {
  let result = [
    BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPerusahaan,
  ]

  return result;
}

export function getAllBeritaAcaraPenyesuaianTersusDocumentTypes(category: PenyesuaianTersusCategory): BeritaAcaraPenyesuaianTersusDocumentType[] {
  let result = [
    BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPenyelenggaraPelabuhan,
    BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasDisnav,
    BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan,
    BeritaAcaraPenyesuaianTersusDocumentType.DokumenLampiranDisnav,
    BeritaAcaraPenyesuaianTersusDocumentType.SuratIjin,
    BeritaAcaraPenyesuaianTersusDocumentType.SuratTugasPerusahaan,    
  ]

  return result;
}

export enum BeritaAcaraPenyesuaianTersusDocumentTypeEnabledProperties {
  None = 0,
  SuratTugasPenyelenggaraPelabuhan = 1,
  SuratTugasDisnav = 2,
  DokumenLampiranPenyelenggaraPelabuhan = 16,
  DokumenLampiranDisnav = 32,
  SuratIjin = 64,
  Lainnya = 128,
}