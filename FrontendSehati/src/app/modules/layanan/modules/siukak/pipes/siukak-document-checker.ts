import { Pipe, PipeTransform } from '@angular/core';
import { SiukakDocument } from '@app/core/models/gen/siukakDocument';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { NzButtonType } from 'ng-zorro-antd/button';

@Pipe({
  name: 'siukakDocumentChecker',
  pure: true,
})
export class SiukakDocumentCheckerPipe
  implements PipeTransform {
  transform(documents: SiukakDocument[], type: SiukakDocumentType): NzButtonType {
    if (documents === null || type === null) return 'default';

    const isExist = documents.find((d) => d.type === type);

    return isExist ? 'primary' : 'default';
  }
}
