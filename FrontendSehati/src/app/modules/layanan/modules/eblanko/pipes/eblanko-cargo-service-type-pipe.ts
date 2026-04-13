import { Pipe, PipeTransform } from '@angular/core';
import { EblankoCargoServiceType } from '@app/core/models/gen/eblankoCargoServiceType';

@Pipe({
  name: 'eblankoCargoServiceType',
  pure: true,
})
export class EblankoCargoServiceTypePipe
  implements PipeTransform {
  transform(item: EblankoCargoServiceType): string {
    if (item == null) return '';

    let translate = '';
    switch (item) {
      case EblankoCargoServiceType.Dock:
        translate = 'Dermaga';
        break;
      case EblankoCargoServiceType.ShipToShip:
        translate = 'Ship To Ship';
        break;
      case EblankoCargoServiceType.Stack:
        translate = 'Penumpukan';
        break;
    }

    return translate;
  }
}
