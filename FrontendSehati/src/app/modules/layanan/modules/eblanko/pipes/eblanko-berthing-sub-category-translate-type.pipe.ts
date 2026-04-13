import { Pipe, PipeTransform } from '@angular/core';
import { EblankoBerthingSubCategory } from '@app/core/models/gen/eblankoBerthingSubCategory';

@Pipe({
  name: 'eblankoBerthingSubCategoryTranslate',
  pure: true,
})
export class EblankoBerthingSubCategoryTranslatePipe
  implements PipeTransform {
  transform(item: EblankoBerthingSubCategory): string {
    if (item == null) return '';

    let translate = '';
    switch (item) {
      case EblankoBerthingSubCategory.Pandu:
        translate = 'Pandu';
        break;
      case EblankoBerthingSubCategory.Tunda:
        translate = 'Tunda';
        break;
    }

    return translate;
  }
}
