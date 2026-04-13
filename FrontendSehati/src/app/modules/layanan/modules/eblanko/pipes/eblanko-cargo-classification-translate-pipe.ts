import { Pipe, PipeTransform } from '@angular/core';
import { EblankoCargoClassification } from '@app/core/models/gen/eblankoCargoClassification';

@Pipe({
  name: 'eblankoCargoClassificationTranslate',
  pure: true,
})
export class EblankoCargoClassificationTranslatePipe
  implements PipeTransform {
  transform(item: EblankoCargoClassification): string {
    if (item == null) return '';

    let translate = '';
    switch (item) {
      case EblankoCargoClassification.LiquidBulk:
        translate = 'Curah Basah';
        break;
      case EblankoCargoClassification.SolidBulk:
        translate = 'Curah Kering';
        break;
      case EblankoCargoClassification.Unitized:
        translate = 'Unitized';
        break;
      case EblankoCargoClassification.FluidBulk:
        translate = 'Curah Cair';
        break;
      case EblankoCargoClassification.BreakBulk:
        translate = 'Break Bulk';
        break;
      case EblankoCargoClassification.Pipe:
        translate = 'Pipa';
        break;
    }

    return translate;
  }
}
