import { FormArray, FormControl, FormGroup, ValidationErrors } from '@angular/forms';

export function validateAllFormFields(formGroup: FormGroup): void {
  Object.keys(formGroup.controls).forEach(field => {
    const control = formGroup.get(field);
    if (control instanceof FormControl) {
      control.markAsTouched({ onlySelf: true });
      control.updateValueAndValidity();
    } else if (control instanceof FormGroup) {
      validateAllFormFields(control);
    } else if (control instanceof FormArray) {
      control.markAsTouched({ onlySelf: true });
      control.updateValueAndValidity();
    }
  });
}

export function serializeFormData2(model: object): FormData {
  let formData = new FormData();
  for (let key in model) {
    if (model.hasOwnProperty(key) && model[key] !== null && model[key] !== undefined) {
      formData.append(key, model[key])
    }
  }
  return formData;
}

export function serializeFormData(model: any, formData: FormData = new FormData(), namespace: string = ''): FormData {
  if ((typeof model !== 'undefined') && model !== null) {
    if (model instanceof Date) {
      formData.append(namespace, model.toISOString());
    } else if (model instanceof Array) {
      for (let i = 0; i < model.length; i++) {
        serializeFormData(model[i], formData, namespace + '[' + i + ']');
      }
    } else if (typeof model === 'object' && !(model instanceof File)) {
      for (let propertyName in model) {
        if (model.hasOwnProperty(propertyName)) {
          serializeFormData(model[propertyName], formData, namespace ? `${namespace}[${propertyName}]` : propertyName);
        }
      }
    } else if (model instanceof File) {
      formData.append(namespace, model);
    } else {
      formData.append(namespace, model.toString());
    }
  }
  return formData;
}

export function getFormValidationErrors(formGroup: FormGroup) {
  Object.keys(formGroup.controls).forEach(key => {
    const controlErrors: ValidationErrors = formGroup.get(key).errors;
    if (controlErrors != null) {
      Object.keys(controlErrors).forEach(keyError => {
        console.log('Key control: ' + key + ', keyError: ' + keyError + ', err value: ', controlErrors[keyError]);
      });
    }
  });
}
