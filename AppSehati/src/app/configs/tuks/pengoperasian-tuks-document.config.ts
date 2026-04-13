import { PengoperasianTuksDocument } from "@app/core/models/gen/pengoperasianTuksDocument";
import { PengoperasianTuksDocumentType } from "@app/core/models/gen/pengoperasianTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PengoperasianTuksService } from "@app/core/services/sehati/pengoperasianTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getPengoperasianTuksDocumentConfigurations(
  service: PengoperasianTuksService,
  documents: PengoperasianTuksDocument[] = [],
  includes: PengoperasianTuksDocumentType[] = []
): DocumentUploadConfiguration<PengoperasianTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PengoperasianTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PengoperasianTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PengoperasianTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPengoperasianTuksDocumentTypes(): PengoperasianTuksDocumentType[] {
  return [
    PengoperasianTuksDocumentType.SuratIjin,
  ]
}