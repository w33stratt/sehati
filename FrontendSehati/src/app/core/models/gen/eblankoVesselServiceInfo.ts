import { EblankoVesselServiceType } from './eblankoVesselServiceType';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoVesselServiceInfo extends BaseEntity<number> { 
    type?: EblankoVesselServiceType;
    facility?: string;
    startDate?: Date;
    endDate?: Date;
    visitQuantity?: number | null;
    entity?: Eblanko;
    fkEntityId?: number;
}
