import { ReportCompanyDto } from './reportCompanyDto';
import { ReportTersusDto } from './reportTersusDto';
import { ReportLayananDocumentDto } from './reportLayananDocumentDto';
import { ReportAuditorDto } from './reportAuditorDto';
import { ReportEmployeeDto } from './reportEmployeeDto';

export interface GeneratePengoperasianTersusBeritaAcaraRequestDto { 
    number?: string;
    permitNumber?: string;
    revision?: number;
    submissionDate?: Date;
    companyRepresentatives?: string[];
    navigationDistrictConclusions?: string[];
    portAuthorityConclusions?: string[];
    company?: ReportCompanyDto;
    fkCompanyId?: string;
    owner?: ReportCompanyDto;
    fkOwnerId?: string;
    tersus?: ReportTersusDto;
    documents?: ReportLayananDocumentDto[];
    auditors?: ReportAuditorDto[];
    id?: number;
    signer?: ReportEmployeeDto;
}
