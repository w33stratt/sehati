import { ValidatorFn, AbstractControl, FormArray } from '@angular/forms';

export class ArrayValidators {
  public static maxLength(max: number): ValidatorFn | any {
    return (control: AbstractControl) => {
      let length = (control.value as any[]).length;
      return length > max ? { maxLength: { requiredLength: max, actualLength: length } } : null;
    }
  }

  public static minLength(min: number): ValidatorFn | any {
    return (control: AbstractControl) => {
      let length = (control.value as any[]).length;
      return length < min ? { minLength: { requiredLength: min, actualLength: length } } : null;
    }
  }

  public static maxLengthIfNotEmpty(max: number): ValidatorFn | any {
    return (control: AbstractControl) => {
      let length = (control.value as any[]).length;
      return length > 0 && length > max ? { maxLength: { requiredLength: max, actualLength: length } } : null;
    }
  }

  public static minLengthIfNotEmpty(min: number): ValidatorFn | any {
    return (control: AbstractControl) => {
      let length = (control.value as any[]).length;
      return length > 0 && length < min ? { minLength: { requiredLength: min, actualLength: length } } : null;
    }
  }
}

export class FormArrayValidators {

  public static maxLength(max: number): ValidatorFn | any {
    return (control: AbstractControl[]) => {
      if (!(control instanceof FormArray)) return;
      return control.length > max ? { maxLength: { requiredLength: max, actualLength: control.length } } : null;
    }
  }

  public static minLength(min: number): ValidatorFn | any {
    return (control: AbstractControl[]) => {
      if (!(control instanceof FormArray)) return;
      return control.length < min ? { minLength: { requiredLength: min, actualLength: control.length } } : null;
    }
  }

  public static maxLengthIfNotEmpty(max: number): ValidatorFn | any {
    return (control: AbstractControl[]) => {
      if (!(control instanceof FormArray)) return;
      return control.length > 0 && control.length > max ? { maxLength: { requiredLength: max, actualLength: control.length } } : null;
    }
  }

  public static minLengthIfNotEmpty(min: number): ValidatorFn | any {
    return (control: AbstractControl[]) => {
      if (!(control instanceof FormArray)) return;
      return control.length > 0 && control.length < min ? { minLength: { requiredLength: min, actualLength: control.length } } : null;
    }
  }
}
