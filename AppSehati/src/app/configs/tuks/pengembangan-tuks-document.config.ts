import { PengembanganTuksDocument } from "@app/core/models/gen/pengembanganTuksDocument";
import { PengembanganTuksDocumentType } from "@app/core/models/gen/pengembanganTuksDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PengembanganTuksService } from "@app/core/services/sehati/pengembanganTuks.service";
// import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";
import { DocumentInfoType, DocumentUploadConfiguration } from "../document-upload-configuration";

export function getPengembanganTuksDocumentConfigurations(
  service: PengembanganTuksService,
  documents: PengembanganTuksDocument[] = [],
  includes: PengembanganTuksDocumentType[] = []
): DocumentUploadConfiguration<PengembanganTuksDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PengembanganTuksDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PengembanganTuksDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PengembanganTuksDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPengembanganTuksDocumentTypes(): PengembanganTuksDocumentType[] {
  return [
    PengembanganTuksDocumentType.SuratIjin,
  ]
}