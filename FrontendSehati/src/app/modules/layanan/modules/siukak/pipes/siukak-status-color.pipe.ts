import { Pipe, PipeTransform } from "@angular/core";
import { SiukakStatus } from "@app/core/models/gen/siukakStatus";

@Pipe({
  name: 'siukakStatusColor',
  pure: true
})
export class SiukakStatusColorPipe implements PipeTransform {
  transform(item: SiukakStatus): string {
    switch (item) {
      case SiukakStatus.Submitted:
        return 'blue';
      case SiukakStatus.ApprovedByPtsa:
        return 'green';
      case SiukakStatus.EvaluatorAssigned:
        return 'orange';
      case SiukakStatus.AuditDateAssigned:
        return 'orange';
      case SiukakStatus.VerifiedByEvaluator:
        return 'green';
      case SiukakStatus.RequiringNCToBeUploaded:
        return 'purple';
      case SiukakStatus.NCUploaded:
        return 'green';
      case SiukakStatus.EvaluationBillingGenerated:
        return 'orange';
      case SiukakStatus.EvaluationInvoiceGenerated:
        return 'cyan';
      case SiukakStatus.EvaluationReceiptGenerated:
        return 'cyan';
      case SiukakStatus.ApprovedByKasi:
        return 'green';
      case SiukakStatus.ReturnedByKasi:
        return 'purple';
      case SiukakStatus.ApprovedByKasubdit:
        return 'green';
      case SiukakStatus.ReturnedByKasubdit:
        return 'purple';
      case SiukakStatus.ApprovedByDirektur:
        return 'green';
      case SiukakStatus.ReturnedByDirektur:
        return 'purple';
      case SiukakStatus.ApprovedByKabagHukum:
        return 'green';
      case SiukakStatus.ReturnedByKabagHukum:
        return 'purple';
      case SiukakStatus.PermitNumberAssigned:
        return 'orange';
      case SiukakStatus.ApprovedByDirjen:
        return 'green';
      case SiukakStatus.ReturnedByDirjen:
        return 'purple';
      case SiukakStatus.BillingGenerated:
        return 'orange';
      case SiukakStatus.InvoiceGenerated:
        return 'cyan';
      case SiukakStatus.SignedByDirjen:
        return 'green';
      case SiukakStatus.Finished:
        return 'darkgreen';
      case SiukakStatus.Revised:
        return 'magenta';
      case SiukakStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
