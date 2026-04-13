import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'formatTerbilang',
  pure: true
})
export class FormatTerbilangPipe implements PipeTransform {
  translatedNumber = {
    0: '', 1: 'satu', 2: 'dua', 3: 'tiga', 4: 'empat', 5: 'lima', 6: 'enam', 7: 'tujuh', 8: 'delapan', 9: 'sembilan'
  }

  thousandsSuffix = ['', ' ribu', ' juta', ' milyar', ' trilyun', ' quadriliun', ' quintiliun'];

  transform(item: number): string {
    if (isNaN(item))
      return '';

    let splittedByThousand = this.splitByThousand(item);
    let result = [];

    splittedByThousand.forEach((hundreds, index) => {
      let hundredDescription = this.describeByHundred(hundreds).trim();
      if (hundredDescription) {
        let suffix = this.thousandsSuffix[index];
        let translation = hundredDescription + suffix;
        if (index > 0 && index < 3 && hundredDescription === 'satu')
          translation = 'se' + suffix.trim();
        result.unshift(translation);
      }
    });

    return result.join(' ');
  }

  splitByThousand(item: number): number[] {
    let thousandDiv = Math.trunc(item / 1000);
    let remainder = item % 1000;

    if (thousandDiv === 0)
      return [remainder];
    else
      return [remainder].concat(this.splitByThousand(thousandDiv));
  }

  describeByHundred(item: number): string {
    let result = [];
    let hundreds = Math.trunc(item / 100);
    let tens = Math.trunc((item % 100) / 10);
    let ones = item % 10;

    if (hundreds > 0) {
      let translatedNumber = this.translatedNumber[hundreds];
      let translation = translatedNumber === 'satu' ? 'seratus' : translatedNumber + ' ratus';
      result.push(translation);
    }

    if (tens > 1) {
      let translatedNumber = this.translatedNumber[tens];
      let translation = translatedNumber === 'satu' ? 'sepuluh' : translatedNumber + ' puluh';
      result.push(translation);
    }

    // special case
    if (tens === 1) {
      let translatedNumber = this.translatedNumber[ones];
      let translation = translatedNumber === 'satu' ? 'sebelas' : translatedNumber + ' belas';
      result.push(translation);
    } else if (ones > 0) {
      let translatedNumber = this.translatedNumber[ones];
      result.push(translatedNumber);
    }

    return result.join(' ');
  }
}
