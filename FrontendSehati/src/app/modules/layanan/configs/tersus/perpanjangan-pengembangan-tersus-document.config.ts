import { PerpanjanganPengembanganTersusDocument } from "@app/core/models/gen/perpanjanganPengembanganTersusDocument";
import { PerpanjanganPengembanganTersusDocumentType } from "@app/core/models/gen/perpanjanganPengembanganTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PerpanjanganPengembanganTersusService } from "@app/core/services/sehati/perpanjanganPengembanganTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPerpanjanganPengembanganTersusDocumentConfigurations(
  service: PerpanjanganPengembanganTersusService,
  documents: PerpanjanganPengembanganTersusDocument[] = [],
  includes: PerpanjanganPengembanganTersusDocumentType[] = []
): DocumentUploadConfiguration<PerpanjanganPengembanganTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PerpanjanganPengembanganTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PerpanjanganPengembanganTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PerpanjanganPengembanganTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPerpanjanganPengembanganTersusDocumentTypes(): PerpanjanganPengembanganTersusDocumentType[] {
  return [
    PerpanjanganPengembanganTersusDocumentType.SuratIjin,
  ]
}