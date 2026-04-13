import { ReportCompanyDto } from './reportCompanyDto';
import { ReportTersusDto } from './reportTersusDto';
import { ReportLayananDocumentDto } from './reportLayananDocumentDto';
import { ReportEmployeeDto } from './reportEmployeeDto';

export interface GeneratePengoperasianTersusPermitRequestDto { 
    number?: string;
    permitNumber?: string;
    permitDate?: Date | null;
    permitExpiredDate?: Date | null;
    revision?: number;
    submissionDate?: Date;
    ossId?: string;
    ossLicenseId?: string;
    ossLicenseNumber?: string;
    ossLicenseCode?: string;
    ossProjectId?: string;
    ossProjectNumber?: string;
    ossProjectRegionId?: string;
    ossProjectAddress?: string;
    ossSector?: string;
    ossKbliDescription?: string;
    ossKbliId?: string;
    company?: ReportCompanyDto;
    fkCompanyId?: string;
    owner?: ReportCompanyDto;
    fkOwnerId?: string;
    tersus?: ReportTersusDto;
    documents?: ReportLayananDocumentDto[];
    id?: number;
    signer?: ReportEmployeeDto;
}
