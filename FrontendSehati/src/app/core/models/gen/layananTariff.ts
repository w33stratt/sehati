import { LayananType } from './layananType';
import { LayananTariffType } from './layananTariffType';
import { Tariff } from './tariff';
import { BaseEntity } from './baseEntity';

export interface LayananTariff extends BaseEntity<number> { 
    type?: LayananType;
    tariffType?: LayananTariffType;
    order?: number;
    tariff?: Tariff;
    fkTariffId?: number;
}
