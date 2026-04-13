import { PenyesuaianTuksDocument } from "@app/core/models/gen/penyesuaianTuksDocument";
import { PenyesuaianTuksDocumentType } from "@app/core/models/gen/penyesuaianTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PenyesuaianTuksService } from "@app/core/services/sehati/penyesuaianTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getPenyesuaianTuksDocumentConfigurations(
  service: PenyesuaianTuksService,
  documents: PenyesuaianTuksDocument[] = [],
  includes: PenyesuaianTuksDocumentType[] = []
): DocumentUploadConfiguration<PenyesuaianTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PenyesuaianTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PenyesuaianTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PenyesuaianTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPenyesuaianTuksDocumentTypes(): PenyesuaianTuksDocumentType[] {
  return [
    PenyesuaianTuksDocumentType.SuratIjin,
  ]
}