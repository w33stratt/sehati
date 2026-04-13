import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'getOtherTechnicalData',
  pure: true,
})
export class GetOtherTechnicalDataPipe implements PipeTransform {
  transform(data: string | null | undefined): string[] {
    try {
      if (data) {
        const parsed = JSON.parse(data);

        if (parsed) {
          return parsed;
        }
      }

      return [];
    } catch (error) {
      return [];
    }
  }
}
