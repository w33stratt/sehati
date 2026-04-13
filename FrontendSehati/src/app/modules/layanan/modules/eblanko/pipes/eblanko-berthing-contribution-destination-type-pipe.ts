import { Pipe, PipeTransform } from '@angular/core';
import { EblankoBerthingContributionDestinationType } from '@app/core/models/gen/eblankoBerthingContributionDestinationType';

@Pipe({
  name: 'eblankoBerthingContributionDestinationType',
  pure: true,
})
export class EblankoBerthingContributionDestinationTypePipe
  implements PipeTransform {
  transform(item: EblankoBerthingContributionDestinationType): string {
    if (item == null) return '';

    let translate = '';
    switch (item) {
      case EblankoBerthingContributionDestinationType.Domestic:
        translate = 'Domestic';
        break;
      case EblankoBerthingContributionDestinationType.Export:
        translate = 'Export';
        break;
    }

    return translate;
  }
}
