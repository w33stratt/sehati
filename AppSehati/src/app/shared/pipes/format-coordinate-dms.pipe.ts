import { Pipe, PipeTransform } from '@angular/core';
import { ICoordinate } from "@app/core/models/gen/iCoordinate";

@Pipe({
  name: 'formatCoordinateDms',
  pure: true
})
export class FormatCoordinateDmsPipe implements PipeTransform {
  transform(coordinate: ICoordinate, type: 'lat' | 'lng'): string {
    let result = '';
    let affix = '';

    if (type === 'lat') {
      if (coordinate.latitudeDegree! < 0) {
        affix = 'LS'; // Southern Hemisphere
      } else {
        affix = 'LU'; // Northern Hemisphere
      }

      result = `${Math.abs(coordinate.latitudeDegree!)}° ${coordinate.latitudeMinute}' ${coordinate.latitudeSecond}"`;
    } else if (type === 'lng') {
      if (coordinate.longitudeDegree! < 0) {
        affix = 'BB'; // Western Hemisphere
      } else {
        affix = 'BT'; // Eastern Hemisphere
      }

      result = `${Math.abs(coordinate.longitudeDegree!)}° ${coordinate.longitudeMinute}' ${coordinate.longitudeSecond}"`;
    }

    return `${result} ${affix}`;
  }
}