import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoEquipmentServiceInfo extends BaseEntity<number> { 
    type?: string;
    description?: string;
    startDate?: Date;
    endDate?: Date;
    entity?: Eblanko;
    fkEntityId?: number;
}
