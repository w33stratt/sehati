import { Pipe, PipeTransform } from "@angular/core";
import { DocumentUploadConfiguration } from "../components/document-upload/document-upload-configuration";

@Pipe({
  name: 'getDocumentTitle',
  pure: true
})
export class GetDocumentTitlePipe implements PipeTransform {
  transform(item: number, configurations: DocumentUploadConfiguration<any>[]): string {
    let configuration = configurations.find(config => config.documentType === item);
    return configuration ? configuration.title : '';    
  }
}