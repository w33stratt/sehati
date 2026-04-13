import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'appTruncate',
  pure: true
})
export class AppTruncatePipe implements PipeTransform {
  transform(item: string, length: number = 36): any {
    let transform = item;
    if (transform && transform.length > length)
      transform = transform.substring(0, length).concat('...');
    return transform;
  }
}
