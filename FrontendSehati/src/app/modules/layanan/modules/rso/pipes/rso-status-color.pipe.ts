import { Pipe, PipeTransform } from '@angular/core';
import { RsoStatus } from '@app/core/models/gen/rsoStatus';

@Pipe({
  name: 'rsoStatusColor',
  pure: true,
})
export class RsoStatusColorPipe implements PipeTransform {
  transform(item: RsoStatus): string {
    switch (item) {
      case RsoStatus.Submitted:
        return 'blue';
      case RsoStatus.AuditDateAssigned:
        return 'blue';
      case RsoStatus.ApprovedByEvaluator:
        return 'green';
      case RsoStatus.ReturnedByEvaluator:
        return 'orange';
      case RsoStatus.ApprovedByCoordinator:
        return 'green';
      case RsoStatus.ReturnedByCoordinator:
        return 'orange';
      case RsoStatus.ApprovedByKasubdit:
        return 'green';
      case RsoStatus.ReturnedByKasubdit:
        return 'orange';
      case RsoStatus.ApprovedByDirektur:
        return 'green';
      case RsoStatus.ReturnedByDirektur:
        return 'orange';
      case RsoStatus.ApprovedByKabagHukum:
        return 'green';
      case RsoStatus.ReturnedByKabagHukum:
        return 'orange';
      case RsoStatus.ApprovedBySesdit:
        return 'green';
      case RsoStatus.ReturnedBySesdit:
        return 'orange';
      case RsoStatus.ApprovedByDirjen:
        return 'green';
      case RsoStatus.ReturnedByDirjen:
        return 'orange';
      case RsoStatus.BillingGenerated:
        return 'orage';
      case RsoStatus.InvoiceGenerated:
        return 'cyan';
      case RsoStatus.ReceiptGenerated:
        return 'green';
      case RsoStatus.Finished:
        return 'darkgreen';
      case RsoStatus.Revised:
        return 'magenta';
      case RsoStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
