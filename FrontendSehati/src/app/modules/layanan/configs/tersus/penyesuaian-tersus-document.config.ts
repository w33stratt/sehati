import { PenyesuaianTersusDocument } from "@app/core/models/gen/penyesuaianTersusDocument";
import { PenyesuaianTersusDocumentType } from "@app/core/models/gen/penyesuaianTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PenyesuaianTersusService } from "@app/core/services/sehati/penyesuaianTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPenyesuaianTersusDocumentConfigurations(
  service: PenyesuaianTersusService,
  documents: PenyesuaianTersusDocument[] = [],
  includes: PenyesuaianTersusDocumentType[] = []
): DocumentUploadConfiguration<PenyesuaianTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PenyesuaianTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PenyesuaianTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PenyesuaianTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPenyesuaianTersusDocumentTypes(): PenyesuaianTersusDocumentType[] {
  return [
    PenyesuaianTersusDocumentType.SuratIjin,
  ]
}