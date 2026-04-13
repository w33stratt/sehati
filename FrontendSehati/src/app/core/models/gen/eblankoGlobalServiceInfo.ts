import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoGlobalServiceInfo extends BaseEntity<number> { 
    vehicleType?: string;
    ticketNumber?: string;
    category?: string;
    entryTime?: Date | null;
    exitTime?: Date | null;
    parkingFee?: number;
    fivePercentParkingFee?: number;
    entity?: Eblanko;
    fkEntityId?: number;
}
