import { SalvageStatus } from './salvageStatus';
import { Salvage } from './salvage';
import { BaseEntity } from './baseEntity';

export interface SalvageNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: SalvageStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: Salvage;
    fkEntityId?: number;
}
