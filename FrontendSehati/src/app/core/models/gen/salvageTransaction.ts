import { SalvageStatus } from './salvageStatus';
import { Salvage } from './salvage';
import { BaseEntity } from './baseEntity';

export interface SalvageTransaction extends BaseEntity<number> { 
    status?: SalvageStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: Salvage;
    fkEntityId?: number;
}
