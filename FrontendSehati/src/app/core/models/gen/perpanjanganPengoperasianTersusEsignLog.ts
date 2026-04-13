import { PerpanjanganPengoperasianTersus } from './perpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
