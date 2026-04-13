import { UploadType } from '@app/core/models/gen/uploadType';
import {
  DocumentInfoType,
  DocumentUploadConfiguration,
} from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { filterDocumentUploadConfigurations } from '../../helpers/document-config-filter';
import { EblankoDocumentType } from '@app/core/models/gen/eblankoDocumentType';

export function getEblankoConfigurations(
  service: any,
  documents: any[] = [],
  includes: any[] = []
): DocumentUploadConfiguration<any>[] {
  let uploadFn = service.uploadFileAsync.bind(service);
  let downloadFn = service.downloadAsync.bind(service);

  let configs: DocumentUploadConfiguration<any>[] = [
    {
      title: 'Dokumen Pendukung',
      data: null,
      size: 50000,
      accept: '.pdf',
      fileType: 'application/pdf',
      infoType: DocumentInfoType.None,
      uploadType: UploadType.Document,
      documentType: EblankoDocumentType.DokumenPendukung,
      isRequired: false,
      uploadFn: uploadFn,
      downloadFn: downloadFn,
    },
  ];

  let newConfigs = filterDocumentUploadConfigurations<any>(
    configs,
    documents,
    includes
  );
  return newConfigs;
}