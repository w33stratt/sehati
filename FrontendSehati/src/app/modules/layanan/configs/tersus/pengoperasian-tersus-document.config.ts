import { PengoperasianTersusDocument } from "@app/core/models/gen/pengoperasianTersusDocument";
import { PengoperasianTersusDocumentType } from "@app/core/models/gen/pengoperasianTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PengoperasianTersusService } from "@app/core/services/sehati/pengoperasianTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPengoperasianTersusDocumentConfigurations(
  service: PengoperasianTersusService,
  documents: PengoperasianTersusDocument[] = [],
  includes: PengoperasianTersusDocumentType[] = []
): DocumentUploadConfiguration<PengoperasianTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PengoperasianTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PengoperasianTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PengoperasianTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPengoperasianTersusDocumentTypes(): PengoperasianTersusDocumentType[] {
  return [
    PengoperasianTersusDocumentType.SuratIjin,
  ]
}