import { Pipe, PipeTransform } from '@angular/core';
import { EblankoStatus } from '@app/core/models/gen/eblankoStatus';

@Pipe({
  name: 'eblankoStatusTranslate',
  pure: true,
})
export class EblankoStatusTranslatePipe implements PipeTransform {
  transform(item: EblankoStatus): string {
    if (item == null) return 'Draft';

    let translate = '';
    switch (item) {
      case EblankoStatus.Submitted:
        translate = 'Diajukan';
        break;
      case EblankoStatus.VerifiedByCoordinator:
        translate = 'Diverifikasi Operator';
        break;
      case EblankoStatus.VerifiedByTreasurer:
        translate = 'Diverifikasi Bendahara';
        break;
      case EblankoStatus.BillingGenerated:
        translate = 'Kode Billing Terbuat';
        break;
      case EblankoStatus.InvoiceGenerated:
        translate = 'Menunggu Pembayaran';
        break;
      case EblankoStatus.Finished:
        translate = 'Selesai';
        break;
      case EblankoStatus.Revised:
        translate = 'Revisi';
        break;
      case EblankoStatus.Rejected:
        translate = 'Ditolak';
        break;
    }

    return translate;
  }
}
