import { PembangunanTersusDocument } from "@app/core/models/gen/pembangunanTersusDocument";
import { PembangunanTersusDocumentType } from "@app/core/models/gen/pembangunanTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PembangunanTersusService } from "@app/core/services/sehati/pembangunanTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPembangunanTersusDocumentConfigurations(
  service: PembangunanTersusService,
  documents: PembangunanTersusDocument[] = [],
  includes: PembangunanTersusDocumentType[] = []
): DocumentUploadConfiguration<PembangunanTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PembangunanTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PembangunanTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PembangunanTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPembangunanTersusDocumentTypes(): PembangunanTersusDocumentType[] {
  return [
    PembangunanTersusDocumentType.SuratIjin,
  ]
}