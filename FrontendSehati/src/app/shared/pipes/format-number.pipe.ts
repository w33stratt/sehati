import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatNumber'
})
export class FormatNumberPipe implements PipeTransform {

  transform(value: number, style: 'currency' | 'decimal' | 'default' = 'default'): number | string {
    let options: any = {};

    if (isNaN(value))
      return value;

    switch (style) {
      case "currency":
        if (value % 1 == 0)
          options = { minimumFractionDigits: 0, maximumFractionDigits: 0 };
        else
          options = { minimumFractionDigits: 2 }

        options.style = style;
        options.currency = 'IDR';
        break;

      case "decimal":
        options.style = style;
        break;
    }

    return new Intl.NumberFormat('id-ID', options).format(value);
  }

}
