import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatDateTimeLocal'
})
export class FormatDateTimeLocalPipe implements PipeTransform {
  transform(dateTimeString: string, showTime: boolean = false): string {
    if (!dateTimeString) return '';

    const date = new Date(dateTimeString);

    // format should be 14:30 12 Desember 2021
    const time = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
    const day = date.toLocaleDateString('id-ID', { day: '2-digit' });
    const month = date.toLocaleDateString('id-ID', { month: 'long' });
    const year = date.toLocaleDateString('id-ID', { year: 'numeric' });

    return showTime ? `${time} ${day} ${month} ${year}` : `${day} ${month} ${year}`;
  }
}
