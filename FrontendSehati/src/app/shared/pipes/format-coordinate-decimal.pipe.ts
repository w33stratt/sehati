import { Pipe, PipeTransform } from "@angular/core";
import { ICoordinate } from "@app/core/models/gen/iCoordinate";

@Pipe({
  name: 'formatCoordinateDecimal',
  pure: true
})
export class FormatCoordinateDecimalPipe implements PipeTransform {
  transform(coordinate: ICoordinate, type: string): string {
    let result = 0;
    let affix = '';

    if (type === 'lat') {      
      if (coordinate.latitudeDegree < 0)
        affix = 'LS';
      else
        affix = 'LU';

      result = Math.abs(coordinate.latitudeDegree) + (coordinate.latitudeMinute / 60) + (coordinate.latitudeSecond / 3600);
    } else {      
      if (coordinate.longitudeDegree < 0)
        affix = 'BB';
      else
        affix = 'BT';

      result = Math.abs(coordinate.longitudeDegree) + (coordinate.longitudeMinute / 60) + (coordinate.longitudeSecond / 3600);   
    }
      
    result = Math.floor(result * 10000) / 10000;    
    return `${result}° ${affix}`;
  }
}
