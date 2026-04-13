import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoBerthingService extends BaseEntity<number> { 
    tugboatQuantity?: number;
    tugDurationInHour?: number | null;
    pilotDurationInHour?: number | null;
    berthingDurationInHour?: number;
    unberthingDurationInHour?: number | null;
    other?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
