import { Pipe, PipeTransform } from "@angular/core";
import { ICoordinate } from "@app/core/models/gen/iCoordinate";

@Pipe({
  name: 'formatCoordinateDms',
  pure: true
})
export class FormatCoordinateDmsPipe implements PipeTransform {
  transform(coordinate: ICoordinate, type: string): string {
    let result = '';
    let affix = '';

    if (type === 'lat') {      
      if (coordinate.latitudeDegree < 0)
        affix = 'LS';
      else
        affix = 'LU';

      result = `${Math.abs(coordinate.latitudeDegree)}° ${coordinate.latitudeMinute}' ${coordinate.latitudeSecond}"`;
    } else {      
      if (coordinate.longitudeDegree < 0)
        affix = 'BB';
      else
        affix = 'BT';

      result = `${Math.abs(coordinate.longitudeDegree)}° ${coordinate.longitudeMinute}' ${coordinate.longitudeSecond}"`;
    }
      
    return `${result} ${affix}`;
  }
}
