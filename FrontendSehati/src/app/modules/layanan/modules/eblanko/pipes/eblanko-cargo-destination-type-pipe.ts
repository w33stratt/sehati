import { Pipe, PipeTransform } from '@angular/core';
import { EblankoCargoDestinationType } from '@app/core/models/gen/eblankoCargoDestinationType';

@Pipe({
  name: 'eblankoCargoDestinationType',
  pure: true,
})
export class EblankoCargoDestinationTypePipe
  implements PipeTransform {
  transform(item: EblankoCargoDestinationType): string {
    if (item == null) return '';

    let translate = '';
    switch (item) {
      case EblankoCargoDestinationType.Export:
        translate = 'Export';
        break;
      case EblankoCargoDestinationType.Import:
        translate = 'Import';
        break;
      case EblankoCargoDestinationType.Domestic:
        translate = 'Dalam Negeri';
        break;
    }

    return translate;
  }
}
