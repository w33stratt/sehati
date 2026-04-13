import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'splitAndCapitalize',
    pure: true
})
export class SplitAndCapitalize implements PipeTransform {
    transform(item: string, splitBy: string = '-'): any {
      const words = item?.split(splitBy);
      return words?.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    }
}
