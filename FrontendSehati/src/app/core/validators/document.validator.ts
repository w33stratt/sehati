import { AbstractControl, ValidatorFn, Validators } from "@angular/forms";
import { ILayananDocument } from "../models/gen/iLayananDocument";

export function documentValidator<TDocumentType>(documentTypes: TDocumentType[]): ValidatorFn | any {
  return (control: AbstractControl) => {
    let values = control.value as ILayananDocument[];
    let length = values.length;
    let requiredDocumentTypes: TDocumentType[] = [...documentTypes];

    for (let i = 0; i < length; i++) {
      let documentType = values[i]['type'] as TDocumentType;
      let isExist = documentTypes.includes(documentType);
      isExist && requiredDocumentTypes.splice(requiredDocumentTypes.indexOf(documentType), 1);
    }

    return requiredDocumentTypes.length === 0 ? null : { missing: { types: requiredDocumentTypes } };
  }
}