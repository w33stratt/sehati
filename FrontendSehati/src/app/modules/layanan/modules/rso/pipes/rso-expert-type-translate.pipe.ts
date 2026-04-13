import { Pipe, PipeTransform } from '@angular/core';
import { RsoCategories } from '@app/core/models/gen/rsoCategories';
import { RsoExpertTypes } from '@app/core/models/gen/rsoExpertTypes';

@Pipe({
  name: 'translateRsoExpertType',
  pure: true,
})
export class RsoExpertTypeTranslatePipe
  implements PipeTransform {
  transform(item: RsoExpertTypes): string {
    if (item == null) return '-';

    let translate = '';
    switch (item) {
      case RsoExpertTypes.Keamanan:
        translate = 'Keamanan';
        break;
      case RsoExpertTypes.Perkapalan:
        translate = 'Perkapalan';
        break;
      case RsoExpertTypes.Intelijen:
        translate = 'Intilijen';
        break;
      case RsoExpertTypes.Kepelabuhan:
        translate = 'Kepelabuhanan';
        break;
      case RsoExpertTypes.ManajemenRisiko:
        translate = 'Manajemen Risiko';
        break;
    }

    return translate;
  }
}
