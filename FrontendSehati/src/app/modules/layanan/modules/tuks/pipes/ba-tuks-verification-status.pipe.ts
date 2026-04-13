import { Pipe, PipeTransform } from "@angular/core";
import { ILayananDocument } from "@app/core/models/gen/iLayananDocument";
import { Tuks } from "@app/core/models/gen/tuks";
import { HasDocumentTypesPipe } from "@app/modules/shared-layanan/pipes/has-document-types.pipe";

interface BeritaAcaraTuks {
  auditors?: {
    isPortAuthority?: boolean;
  }[],
  tuks?: Tuks;
  documents?: ILayananDocument[];
}

@Pipe({
  name: 'beritaAcaraTuksVerificationStatus',
  pure: true
})
export class BeritaAcaraTuksVerificationStatusPipe implements PipeTransform {
  transform(item: BeritaAcaraTuks, documentTypes: number | number[], isPortAuthority: boolean, type: string): boolean {
    let isAuditorValid = item.auditors.some(auditor => auditor.isPortAuthority === isPortAuthority);
    let isDocumentValid = new HasDocumentTypesPipe().transform(item.documents, documentTypes);
    let isNearestTuksValid = !!item.tuks.nearestPublicInterestTuksCompany && !!item.tuks.nearestSimilarCommodityTuksCompany;
    let isSbnpFacilitiesValid = item.tuks.sbnpFacilities.length > 0;

    switch (type) {
      case 'auditor':
        return isAuditorValid;
      case 'document':
        return isDocumentValid;
      case 'form':
        return isPortAuthority ? isNearestTuksValid : isSbnpFacilitiesValid;
      case 'all':
        return isAuditorValid && isDocumentValid && (isPortAuthority ? isNearestTuksValid : isSbnpFacilitiesValid);
    }
  }
}
