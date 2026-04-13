import { Pipe, PipeTransform } from '@angular/core';
import { PemanfaatanGarisPantaiCategories } from '@app/core/models/gen/pemanfaatanGarisPantaiCategories';

@Pipe({
  name: 'pemanfaatanGarisPantaiCategoryTranslate',
  pure: true,
})
export class PemanfaatanGarisPantaiCategoryTranslatePipe
  implements PipeTransform
{
  transform(item: PemanfaatanGarisPantaiCategories): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case PemanfaatanGarisPantaiCategories.Tpk:
        translate = 'TPK';
        break;
      case PemanfaatanGarisPantaiCategories.NonTpk:
        translate = 'NON-TPK';
        break;
    }

    return translate;
  }
}
