import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoMasterCableService extends BaseEntity<number> { 
    berthingStartDate?: Date | null;
    position?: string;
    sentDate?: Date | null;
    captainNews?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
