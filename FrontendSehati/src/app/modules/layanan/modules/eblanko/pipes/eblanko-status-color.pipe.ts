import { Pipe, PipeTransform } from '@angular/core';
import { EblankoStatus } from '@app/core/models/gen/eblankoStatus';

@Pipe({
  name: 'eblankoStatusColor',
  pure: true,
})
export class EblankoStatusColorPipe implements PipeTransform {
  transform(item: EblankoStatus): string {
    switch (item) {
      case EblankoStatus.Submitted:
        return 'blue';
      case EblankoStatus.VerifiedByCoordinator:
        return 'green';
      case EblankoStatus.VerifiedByTreasurer:
        return 'yellow';
      case EblankoStatus.BillingGenerated:
        return 'orange';
      case EblankoStatus.InvoiceGenerated:
        return 'cyan';
      case EblankoStatus.Finished:
        return 'darkgreen';
      case EblankoStatus.Revised:
        return 'magenta';
      case EblankoStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
