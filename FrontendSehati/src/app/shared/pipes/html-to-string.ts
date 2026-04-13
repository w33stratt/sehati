import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'htmlToString',
  pure: true
})
export class HtmlToStringPipe implements PipeTransform {
  transform(item: string): any {
    return item.replace(/<[^>]*>/g, '');
  }
}
