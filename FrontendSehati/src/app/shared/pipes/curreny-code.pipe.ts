import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyCode'
})
export class CurrencyCodePipe implements PipeTransform {
  transform(currencyCode: string): string {
    switch (currencyCode) {
      case '1':
        return 'IDR';
      case '2':
        return 'USD';
      default:
        return '';
    }
  }
}