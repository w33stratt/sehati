import { PerpanjanganPengoperasianTersusDocument } from "@app/core/models/gen/perpanjanganPengoperasianTersusDocument";
import { PerpanjanganPengoperasianTersusDocumentType } from "@app/core/models/gen/perpanjanganPengoperasianTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PerpanjanganPengoperasianTersusService } from "@app/core/services/sehati/perpanjanganPengoperasianTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPerpanjanganPengoperasianTersusDocumentConfigurations(
  service: PerpanjanganPengoperasianTersusService,
  documents: PerpanjanganPengoperasianTersusDocument[] = [],
  includes: PerpanjanganPengoperasianTersusDocumentType[] = []
): DocumentUploadConfiguration<PerpanjanganPengoperasianTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PerpanjanganPengoperasianTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PerpanjanganPengoperasianTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PerpanjanganPengoperasianTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPerpanjanganPengoperasianTersusDocumentTypes(): PerpanjanganPengoperasianTersusDocumentType[] {
  return [
    PerpanjanganPengoperasianTersusDocumentType.SuratIjin,
  ]
}