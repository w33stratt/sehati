import { LayananType } from './layananType';
import { LayananTariffType } from './layananTariffType';
import { KemenhubSimponiBillingStatusResponseDto } from './kemenhubSimponiBillingStatusResponseDto';

export interface UpdateBillingStatusDto { 
    id?: number;
    layananType?: LayananType;
    layananTariffType?: LayananTariffType;
    response?: KemenhubSimponiBillingStatusResponseDto;
}
