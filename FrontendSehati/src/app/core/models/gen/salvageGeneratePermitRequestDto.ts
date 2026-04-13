import { ReportCompanyDto } from './reportCompanyDto';
import { ReportSatuanKerjaDto } from './reportSatuanKerjaDto';
import { ReportCoordinateDto } from './reportCoordinateDto';
import { ReportEmployeeDto } from './reportEmployeeDto';

export interface SalvageGeneratePermitRequestDto { 
    number?: string;
    permitNumber?: string;
    permitDate?: Date | null;
    permitExpiredDate?: Date | null;
    submissionDate?: Date;
    ossKbliId?: string;
    activityObject?: string;
    activityImplementation?: string;
    projectAddress?: string;
    company?: ReportCompanyDto;
    auditors?: ReportSatuanKerjaDto[];
    coordinates?: ReportCoordinateDto[];
    signer?: ReportEmployeeDto;
}
