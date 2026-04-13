import { RsoCategories } from './rsoCategories';
import { ReportCompanyDto } from './reportCompanyDto';
import { Region } from './region';
import { ReportLayananDocumentDto } from './reportLayananDocumentDto';
import { ReportRsoExpertDto } from './reportRsoExpertDto';
import { ReportEmployeeDto } from './reportEmployeeDto';

export interface RsoGeneratePermitRequestDto { 
    id?: number;
    number?: string;
    permitNumber?: string;
    category?: RsoCategories;
    permitDate?: Date | null;
    submissionDate?: Date | null;
    company?: ReportCompanyDto;
    fkCompanyId?: string;
    owner?: ReportCompanyDto;
    projectAddress?: string;
    projectRegion?: Region;
    fkProjectRegionId?: string;
    fkOwnerId?: string;
    businessType?: string;
    auditType?: string;
    auditDate?: Date | null;
    location?: string;
    legalEntityValidation?: string;
    legalEntityApprovalName?: string;
    legalEntityApprovalDate?: Date | null;
    companyLeaderName?: string;
    personInCharge?: string;
    documents?: ReportLayananDocumentDto[];
    experts?: ReportRsoExpertDto[];
    signer?: ReportEmployeeDto;
}
