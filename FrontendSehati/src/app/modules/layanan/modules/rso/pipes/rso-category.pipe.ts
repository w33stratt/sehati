import { Pipe, PipeTransform } from '@angular/core';
import { RsoCategories } from '@app/core/models/gen/rsoCategories';

@Pipe({
  name: 'rsoCategoryTranslate',
  pure: true,
})
export class RsoCategoryTranslatePipe
  implements PipeTransform {
  transform(item: RsoCategories): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case RsoCategories.Penetapan:
        translate = 'Penetapan';
        break;
      case RsoCategories.Perpanjangan:
        translate = 'Perpanjangan';
        break;
    }

    return translate;
  }
}
