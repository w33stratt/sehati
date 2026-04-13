import { PerpanjanganPengoperasianTuks } from './perpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
