import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoCargoService extends BaseEntity<number> { 
    cargoName?: string;
    stackingStartDate?: Date | null;
    stackingEndDate?: Date | null;
    entity?: Eblanko;
    fkEntityId?: number;
}
