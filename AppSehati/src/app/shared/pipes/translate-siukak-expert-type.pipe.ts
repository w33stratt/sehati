import { Pipe, PipeTransform } from '@angular/core';
import { SiukakExpertTypes } from '@app/core/models/gen/siukakExpertTypes';
import { SiukakStatus } from '@app/core/models/gen/siukakStatus';

@Pipe({
  name: 'translateSiukakExpertType',
  pure: true,
})
export class TranslateSiukakExpertTypePipe implements PipeTransform {
  transform(item: SiukakExpertTypes): string {
    if (item == null) return '-';

    let translate = '';
    switch (item) {
      case SiukakExpertTypes.Pelaut:
        translate = 'Pelaut';
        break;
      case SiukakExpertTypes.NonPelaut:
        translate = 'Non-Pelaut';
        break;
    }

    return translate;
  }
}
