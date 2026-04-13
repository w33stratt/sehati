import { PerpanjanganPembangunanTersusDocument } from "@app/core/models/gen/perpanjanganPembangunanTersusDocument";
import { PerpanjanganPembangunanTersusDocumentType } from "@app/core/models/gen/perpanjanganPembangunanTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PerpanjanganPembangunanTersusService } from "@app/core/services/sehati/perpanjanganPembangunanTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPerpanjanganPembangunanTersusDocumentConfigurations(
  service: PerpanjanganPembangunanTersusService,
  documents: PerpanjanganPembangunanTersusDocument[] = [],
  includes: PerpanjanganPembangunanTersusDocumentType[] = []
): DocumentUploadConfiguration<PerpanjanganPembangunanTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PerpanjanganPembangunanTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PerpanjanganPembangunanTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PerpanjanganPembangunanTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPerpanjanganPembangunanTersusDocumentTypes(): PerpanjanganPembangunanTersusDocumentType[] {
  return [
    PerpanjanganPembangunanTersusDocumentType.SuratIjin,
  ]
}