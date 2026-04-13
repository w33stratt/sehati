import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { v4 as uuidv4 } from 'uuid';

export function filterDocumentUploadConfigurations<T>(
  configs: DocumentUploadConfiguration<T>[],
  documents: ILayananDocument[],
  includes: T[]
) {
  let filteredConfigs = configs.filter((e) => includes.includes(e.documentType));

  let newConfigs: DocumentUploadConfiguration<T>[] = [];
  for (let filteredConfig of filteredConfigs) {
    filteredConfig.id = uuidv4();
    
    let filteredDocuments = documents.filter(
      (e) => e['type'] === filteredConfig.documentType
    );

    if (!filteredConfig.multiple) {
      let newConfig = { id: uuidv4(), ...filteredConfig };
      if (filteredDocuments.length > 0) {
        newConfig.data = filteredDocuments[0];
      }
      newConfigs.push(newConfig);
    } else {
      if (filteredDocuments.length > 0) {
        filteredDocuments.forEach((document, index) => {
          let newConfig = { id: uuidv4(), ...filteredConfig };
          newConfig.data = document;
          newConfig.canAdd = index === 0 ? true : false;
          newConfig.canRemove = index === 0 ? false : true;
          newConfigs.push(newConfig);
        });
      } else {
        let newConfig = { id: uuidv4(), ...filteredConfig };
        newConfig.canAdd = true;
        newConfig.canRemove = false;
        newConfigs.push(newConfig);
      }
    }
  }

  return newConfigs;
}