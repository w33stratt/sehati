import { PerpanjanganPembangunanTuksDocument } from "@app/core/models/gen/perpanjanganPembangunanTuksDocument";
import { PerpanjanganPembangunanTuksDocumentType } from "@app/core/models/gen/perpanjanganPembangunanTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PerpanjanganPembangunanTuksService } from "@app/core/services/sehati/perpanjanganPembangunanTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getPerpanjanganPembangunanTuksDocumentConfigurations(
  service: PerpanjanganPembangunanTuksService,
  documents: PerpanjanganPembangunanTuksDocument[] = [],
  includes: PerpanjanganPembangunanTuksDocumentType[] = []
): DocumentUploadConfiguration<PerpanjanganPembangunanTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PerpanjanganPembangunanTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PerpanjanganPembangunanTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PerpanjanganPembangunanTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPerpanjanganPembangunanTuksDocumentTypes(): PerpanjanganPembangunanTuksDocumentType[] {
  return [
    PerpanjanganPembangunanTuksDocumentType.SuratIjin,
  ]
}