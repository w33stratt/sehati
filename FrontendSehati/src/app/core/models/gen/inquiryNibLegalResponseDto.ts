import { NibStatus } from './nibStatus';
import { BusinessType } from './businessType';
import { OssPersonInChargeDto } from './ossPersonInChargeDto';
import { OssShareholderDto } from './ossShareholderDto';

export interface InquiryNibLegalResponseDto { 
    ossId?: string;
    nib?: string;
    nibDate?: Date;
    nibChangeDate?: Date | null;
    nibStatus?: NibStatus;
    legalEntityStatus?: string;
    businessType?: BusinessType;
    name?: string;
    npwp?: string;
    email?: string;
    phoneNumber?: string;
    address?: string;
    administrativeAreaLevel4Name?: string;
    administrativeAreaLevel5Name?: string;
    postalCode?: string;
    aktaPengesahanNumber?: string;
    aktaPengesahanDate?: Date | null;
    regionId?: string;
    investmentStatus?: string;
    totalBasicCapital?: number;
    totalSubscribedCapital?: number;
    totalCapitalInCash?: number;
    personsInCharge?: OssPersonInChargeDto[];
    shareholders?: OssShareholderDto[];
}
