import { PemanfaatanGarisPantaiCategories } from './pemanfaatanGarisPantaiCategories';
import { ReportCompanyDto } from './reportCompanyDto';
import { Region } from './region';
import { ReportSatuanKerjaDto } from './reportSatuanKerjaDto';
import { ReportDockDto } from './reportDockDto';
import { ReportLayananDocumentDto } from './reportLayananDocumentDto';
import { ReportEmployeeDto } from './reportEmployeeDto';

export interface PemanfaatanGarisPantaiGeneratePermitRequestDto { 
    id?: number;
    number?: string;
    permitNumber?: string;
    category?: PemanfaatanGarisPantaiCategories;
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
    personInCharge?: string;
    portAuthority?: ReportSatuanKerjaDto;
    docks?: ReportDockDto[];
    documents?: ReportLayananDocumentDto[];
    signer?: ReportEmployeeDto;
}
