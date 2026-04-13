import { Pipe, PipeTransform } from '@angular/core';
import { PemanfaatanGarisPantaiStatus } from '@app/core/models/gen/pemanfaatanGarisPantaiStatus';

@Pipe({
  name: 'pemanfaatanGarisPantaiStatusColor',
  pure: true,
})
export class PemanfaatanGarisPantaiStatusColorPipe implements PipeTransform {
  transform(item: PemanfaatanGarisPantaiStatus): string {
    switch (item) {
      case PemanfaatanGarisPantaiStatus.Submitted:
        return 'blue';
      case PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority:
        return 'blue';
      case PemanfaatanGarisPantaiStatus.ApprovedByEvaluator:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedByEvaluator:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.ApprovedByCoordinator:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedByCoordinator:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.ApprovedByKasubdit:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedByKasubdit:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.ApprovedByDirektur:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedByDirektur:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedByKabagHukum:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.ApprovedBySesdit:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedBySesdit:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.ApprovedByDirjen:
        return 'green';
      case PemanfaatanGarisPantaiStatus.ReturnedByDirjen:
        return 'orange';
      case PemanfaatanGarisPantaiStatus.Finished:
        return 'darkgreen';
      case PemanfaatanGarisPantaiStatus.Revised:
        return 'magenta';
      case PemanfaatanGarisPantaiStatus.Rejected:
        return 'darkred';
      default:
        return 'default';
    }
  }
}
