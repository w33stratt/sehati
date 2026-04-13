import { Pipe, PipeTransform } from "@angular/core";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { Tersus } from "@app/core/models/gen/tersus";
import { HasDocumentTypesPipe } from "@app/modules/shared-layanan/pipes/has-document-types.pipe";

interface BeritaAcaraTersus {
  auditors?: {
    isPortAuthority?: boolean;
  }[],
  tersus?: Tersus;
  documents?: ILayananDocument[];
}

@Pipe({
  name: 'beritaAcaraTersusVerificationStatus',
  pure: true
})
export class BeritaAcaraTersusVerificationStatusPipe implements PipeTransform {
  transform(item: BeritaAcaraTersus, documentTypes: number | number[], isPortAuthority: boolean, type: string): boolean {
    let isAuditorValid = item.auditors.some(auditor => auditor.isPortAuthority === isPortAuthority);
    let isDocumentValid = new HasDocumentTypesPipe().transform(item.documents, documentTypes);
    let isNearestTersusValid = !!item.tersus.nearestPublicInterestTersusCompany && !!item.tersus.nearestSimilarCommodityTersusCompany;
    let isSbnpFacilitiesValid = item.tersus.sbnpFacilities.length > 0;

    switch (type) {
      case 'auditor':
        return isAuditorValid;
      case 'document':
        return isDocumentValid;
      case 'form':
        return isPortAuthority ? isNearestTersusValid : isSbnpFacilitiesValid;
      case 'all':
        return isAuditorValid && isDocumentValid && (isPortAuthority ? isNearestTersusValid : isSbnpFacilitiesValid);
    }
  }
}
