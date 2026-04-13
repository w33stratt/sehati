import { Salvage } from './salvage';
import { BaseEntity } from './baseEntity';

export interface SalvageChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: Salvage;
    fkEntityId?: number;
}
