import { EblankoBerthingLocation } from './eblankoBerthingLocation';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoStevedoringService extends BaseEntity<number> { 
    startDate?: Date;
    endDate?: Date;
    berthingLocation?: EblankoBerthingLocation;
    entity?: Eblanko;
    fkEntityId?: number;
}
