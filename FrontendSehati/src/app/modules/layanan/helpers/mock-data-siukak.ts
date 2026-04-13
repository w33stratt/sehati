import { Company } from "@app/core/models/gen/company";
import { Siukak } from "@app/core/models/gen/siukak"
import { SiukakDocument } from "@app/core/models/gen/siukakDocument"
import { SiukakDocumentType } from "@app/core/models/gen/siukakDocumentType"

export function getMockDataSiukak(version: string, company: Company, documentTypes: SiukakDocumentType[]): Siukak {
  return {
    "id": 0,
    "fkCompanyId": company.id,
    "fkOwnerId": company.id,
    "experts": [
      {
        id: 0,
        name: 'Joko',
        position: 'Manager',
        fkDocumentId: 1,
      },
      {
        id: 0,
        name: 'Mbah Kekong',
        position: 'Konsultan Spiritual',
        fkDocumentId: 1,
      }
    ],
    "documents": getMockDataSiukakDocument(version, documentTypes),
  }
}

export function getMockDataSiukakDocument(version: string, documentTypes: SiukakDocumentType[]): SiukakDocument[] {
  return documentTypes.map(documentType => {
    return {
      "id": 0,
      "number": "number" + version,
      "date": new Date(),
      "expiredDate": new Date(),
      "issuer": "issuer" + version,
      "description": "description" + version,
      "type": documentType,
      "fkEntityId": 0,
      "fkUploadId": 1
    }
  });
}

