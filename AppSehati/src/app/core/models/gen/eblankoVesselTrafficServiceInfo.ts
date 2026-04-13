import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoVesselTrafficServiceInfo extends BaseEntity<number> { 
    type?: string;
    vesselQuantity?: number;
    unit?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
