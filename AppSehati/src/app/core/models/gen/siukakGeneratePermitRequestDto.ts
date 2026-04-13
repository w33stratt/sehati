import { ReportCompanyDto } from './reportCompanyDto';
import { ReportLayananDocumentDto } from './reportLayananDocumentDto';
import { ReportEmployeeDto } from './reportEmployeeDto';

export interface SiukakGeneratePermitRequestDto { 
    id?: number;
    number?: string;
    permitNumber?: string;
    permitDate?: Date | null;
    submissionDate?: Date;
    company?: ReportCompanyDto;
    fkCompanyId?: string;
    owner?: ReportCompanyDto;
    fkOwnerId?: string;
    companyOwnerName?: string;
    companyOwnerAddress?: string;
    documents?: ReportLayananDocumentDto[];
    signer?: ReportEmployeeDto;
}
