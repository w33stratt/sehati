import { LayananType } from './layananType';
import { LayananTariffType } from './layananTariffType';

export interface CheckBillingStatusJobDto { 
    id?: number;
    layananType?: LayananType;
    layananTariffType?: LayananTariffType;
    simponiBillingCode?: string;
}
