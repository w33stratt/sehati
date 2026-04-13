import { Pipe, PipeTransform } from '@angular/core';
import { RsoCategories } from '@app/core/models/gen/rsoCategories';
import { RsoDocument } from '@app/core/models/gen/rsoDocument';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { NzButtonType } from 'ng-zorro-antd/button';

@Pipe({
  name: 'rsoDocumentChecker',
  pure: true,
})
export class RsoDocumentCheckedPipe
  implements PipeTransform {
  transform(documents: RsoDocument[], type: RsoDocumentType): NzButtonType {
    if (documents === null || type === null) return 'default';

    const isExist = documents.find((d) => d.type === type);

    return isExist ? 'primary' : 'default';
  }
}
