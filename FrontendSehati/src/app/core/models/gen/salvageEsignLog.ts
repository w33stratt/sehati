import { Salvage } from './salvage';
import { BaseEntity } from './baseEntity';

export interface SalvageEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: Salvage;
    fkEntityId?: number;
}
