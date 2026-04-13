import { Pipe, PipeTransform } from "@angular/core";
import { SiukakDocumentType } from "@app/core/models/gen/siukakDocumentType";

@Pipe({
  name: 'translateSiukakDocumentType',
  pure: true
})
export class TranslateSiukakDocumentTypePipe implements PipeTransform {
  transform(item: SiukakDocumentType): string {
    let translate = '';

    switch (item) {
      case SiukakDocumentType.SuratIjin:
        translate = 'Surat Ijin';
        break;
      case SiukakDocumentType.Lainnya:
        translate = 'Dokumen Pendukung';
        break;
    }

    return translate;
  }
}