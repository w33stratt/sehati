import { Pipe, PipeTransform } from "@angular/core";
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInMonths } from "date-fns";

@Pipe({
  name: 'timeInterval',
  pure: true
})
export class TimeIntervalPipe implements PipeTransform {
  transform(createdAt: Date): any {
    let createdDate = new Date(createdAt)
    let nowDate = new Date();

    const diffMonths = differenceInMonths(nowDate, createdDate);
    const diffDays = differenceInDays(nowDate, createdDate);
    const diffHours = differenceInHours(nowDate, createdDate);
    const diffMinutes = differenceInMinutes(nowDate, createdDate);

    if (diffMonths > 0) {
      return `${diffMonths} bulan yang lalu`;
    } else if (diffDays > 0) {
      return `${diffDays} hari yang lalu`;
    } else if (diffHours > 0) {
      return `${diffHours} jam yang lalu`
    } else if (diffMinutes > 0) {
      return `${diffMinutes} menit yang lalu`
    } else {
      return 'Baru Saja';
    }
  }
}
