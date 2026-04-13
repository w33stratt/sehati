import { PengembanganTersusDocument } from "@app/core/models/gen/pengembanganTersusDocument";
import { PengembanganTersusDocumentType } from "@app/core/models/gen/pengembanganTersusDocumentType";
import { UploadType } from "@app/core/models/gen/uploadType";
import { PengembanganTersusService } from "@app/core/services/sehati/pengembanganTersus.service";
import { DocumentInfoType, DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { filterDocumentUploadConfigurations } from "../../helpers/document-config-filter";

export function getPengembanganTersusDocumentConfigurations(
  service: PengembanganTersusService,
  documents: PengembanganTersusDocument[] = [],
  includes: PengembanganTersusDocumentType[] = []
): DocumentUploadConfiguration<PengembanganTersusDocumentType>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs = [
    {
      title: 'Surat Ijin',
      data: documents.find(e => e.type === PengembanganTersusDocumentType.SuratIjin),
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: PengembanganTersusDocumentType.SuratIjin,
      isRequired: false,
      uploadFn: null,
      downloadFn: downloadFn
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<PengembanganTersusDocumentType>(configs, documents, includes);
  return newConfigs;
}

export function getAllPengembanganTersusDocumentTypes(): PengembanganTersusDocumentType[] {
  return [
    PengembanganTersusDocumentType.SuratIjin,
  ]
}