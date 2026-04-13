import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoBerthingServiceInfo extends BaseEntity<number> { 
    isPiloting?: boolean;
    durationInHour?: number;
    grossTonnage?: number;
    movementQuantity?: number;
    entity?: Eblanko;
    fkEntityId?: number;
}
