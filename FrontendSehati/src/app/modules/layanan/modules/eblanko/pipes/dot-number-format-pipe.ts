import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dotNumberFormat',
})
export class DotNumberFormatPipe implements PipeTransform {
  transform(value: number | string, fractionDigits: number = 0): string {
    if (value == null || value === '') return '0';

    const numberValue = parseFloat(value.toString());

    return numberValue.toLocaleString('de-DE', {
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    });
  }
}
