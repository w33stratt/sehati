import { PerpanjanganPengembanganTuksDocument } from "@app/core/models/gen/perpanjanganPengembanganTuksDocument";
import { PerpanjanganPengembanganTuksDocumentType } from "@app/core/models/gen/perpanjanganPengembanganTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PerpanjanganPengembanganTuksService } from "@app/core/services/sehati/perpanjanganPengembanganTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getPerpanjanganPengembanganTuksDocumentConfigurations(
  service: PerpanjanganPengembanganTuksService,
  documents: PerpanjanganPengembanganTuksDocument[] = [],
  includes: PerpanjanganPengembanganTuksDocumentType[] = []
): DocumentUploadConfiguration<PerpanjanganPengembanganTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PerpanjanganPengembanganTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PerpanjanganPengembanganTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PerpanjanganPengembanganTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPerpanjanganPengembanganTuksDocumentTypes(): PerpanjanganPengembanganTuksDocumentType[] {
  return [
    PerpanjanganPengembanganTuksDocumentType.SuratIjin,
  ]
}