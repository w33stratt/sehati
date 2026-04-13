import { Pipe, PipeTransform } from "@angular/core";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";

@Pipe({
  name: 'hasDocumentTypes',
  pure: true
})
export class HasDocumentTypesPipe implements PipeTransform {
  transform(items: ILayananDocument[], documentTypes: number | number[]): boolean {
    let documentTypesArray: number[] = Array.isArray(documentTypes) ? documentTypes : [documentTypes];
    return documentTypesArray.every(documentType => items.some(item => item['type'] === documentType));
  }
}