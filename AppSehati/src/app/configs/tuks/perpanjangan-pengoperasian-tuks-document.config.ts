import { PerpanjanganPengoperasianTuksDocument } from "@app/core/models/gen/perpanjanganPengoperasianTuksDocument";
import { PerpanjanganPengoperasianTuksDocumentType } from "@app/core/models/gen/perpanjanganPengoperasianTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/perpanjanganPengoperasianTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getPerpanjanganPengoperasianTuksDocumentConfigurations(
  service: PerpanjanganPengoperasianTuksService,
  documents: PerpanjanganPengoperasianTuksDocument[] = [],
  includes: PerpanjanganPengoperasianTuksDocumentType[] = []
): DocumentUploadConfiguration<PerpanjanganPengoperasianTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PerpanjanganPengoperasianTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PerpanjanganPengoperasianTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PerpanjanganPengoperasianTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPerpanjanganPengoperasianTuksDocumentTypes(): PerpanjanganPengoperasianTuksDocumentType[] {
  return [
    PerpanjanganPengoperasianTuksDocumentType.SuratIjin,
  ]
}