import { FormGroup } from "@angular/forms";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { DocumentUploadConfiguration } from "./document-upload-configuration";
import { Upload } from "@app/core/models/gen/upload";

interface TLayananDocument<TDocumentType> extends Partial<ILayananDocument> {
  id?: number;
  type?: TDocumentType;
  fkEntityId?: number;
}

export function documentUpload<T extends TLayananDocument<TDocumentType>, TDocumentType>(form: FormGroup, model: ILayananDocument, config: DocumentUploadConfiguration<TDocumentType>, entityId: number = null, formDocumentKey: string = 'documents'): void {
  let documents: T[] = JSON.parse(JSON.stringify(form.get(formDocumentKey).value));
  let document: T = documents.find(e => e.fkUploadId === config.data?.fkUploadId) || {
    id: 0,
    type: config.documentType,
    fkEntityId: entityId ?? form.get('id').value,
    fkUploadId: model.fkUploadId,
  } as T;

  let oldUploadId = config.data?.fkUploadId;  

  document.number = model.number;
  document.date = model.date;
  document.expiredDate = model.expiredDate;
  document.issuer = model.issuer;
  document.description = model.description;
  document.isLifetime = model.isLifetime;
  document.upload = model.upload;
  document.fkUploadId = model.upload.id;

  config.data = { ...config.data, ...document };

  form.get(formDocumentKey).patchValue([
    ...form.get(formDocumentKey).value.filter(e => e.fkUploadId !== oldUploadId),
    document
  ]);
}

export function documentUploadRemove<T extends ILayananDocument>(form: FormGroup, upload: Upload, formDocumentKey: string = 'documents'): void {
  if (upload && upload.id) {
    let documentControl = form.get(formDocumentKey);
    let documents: T[] = documentControl.value;
    documentControl.patchValue([...documents.filter(e => e.fkUploadId !== upload.id)]);
  }
}

