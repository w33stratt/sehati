import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'vesselName',
  pure: true,
})
export class VesselNamePipe implements PipeTransform {
  transform(item: any): string {
    if (item) {
      return `${item.name} (Pemilik: ${item.ownerName}, Nomor Registrasi: ${item.registrationNumber})`;
    }

    return '-';
  }
}
