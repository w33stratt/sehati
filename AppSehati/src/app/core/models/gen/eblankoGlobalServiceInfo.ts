import { Tariff } from './tariff';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoGlobalServiceInfo extends BaseEntity<number> { 
    volume?: number;
    total?: number;
    description?: string;
    tariff?: Tariff;
    fkTariffId?: number;
    entity?: Eblanko;
    fkEntityId?: number;
}
