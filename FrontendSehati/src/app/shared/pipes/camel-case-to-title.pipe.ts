import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'camelCaseToTitle',
  pure: true,
})
export class CamelCaseToTitlePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    
    // Split the string at uppercase letters
    const words = value.split(/(?=[A-Z])/);
    
    // Capitalize the first letter of each word and join them
    return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }
}