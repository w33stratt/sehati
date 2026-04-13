import { Pipe, PipeTransform } from '@angular/core';
import { Region } from "@app/core/models/gen/region";

@Pipe({
  name: 'getRegionName',
  pure: true
})
export class GetRegionNamePipe implements PipeTransform {
  constructor() { }

  findRegion = (region: Region, type: number): Region => {
    if (!region)
      return null;
    
    if (region.type === type)
      return region;

    if (region.parent)
      return this.findRegion(region.parent, type);
    else
      return null;
  }

  transform(region: Region, type: number): string {
    let result = this.findRegion(region, type);
    return result ? result.name : '';
  }
}
