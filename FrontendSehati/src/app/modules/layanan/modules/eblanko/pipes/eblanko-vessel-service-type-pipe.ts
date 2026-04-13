import { Pipe, PipeTransform } from '@angular/core';
import { EblankoVesselServiceType } from '@app/core/models/gen/eblankoVesselServiceType';

@Pipe({
  name: 'eblankoVeselServiceType',
  pure: true,
})
export class EblankoVesselServiceTypePipe
  implements PipeTransform {
  transform(item: EblankoVesselServiceType): string {
    if (item == null) return '';

    let translate = '';
    switch (item) {
      case EblankoVesselServiceType.Dock:
        translate = 'Labuh';
        break;
      case EblankoVesselServiceType.Moor:
        translate = 'Tambat';
        break;
      case EblankoVesselServiceType.Pilot:
        translate = 'Pandu';
        break;
      case EblankoVesselServiceType.Tug:
        translate = 'Tunda';
        break;
    }

    return translate;
  }
}
