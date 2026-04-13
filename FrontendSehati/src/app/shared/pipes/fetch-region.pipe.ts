import { Pipe, PipeTransform } from '@angular/core';
import { Region } from "@app/core/models/gen/region";
import { RegionService } from '@app/core/services/sehati/region.service';
import { Observable, of } from 'rxjs';

@Pipe({
  name: 'fetchRegion',
  pure: true
})
export class FetchRegionPipe implements PipeTransform {
  constructor(
    private regionService: RegionService
  ) { }

  transform(id: string): Observable<Region> {
    if (!id) return of(null);    
    return this.regionService.getAsync(id);
  }
}
