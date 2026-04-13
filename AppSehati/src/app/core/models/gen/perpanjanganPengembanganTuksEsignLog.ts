import { PerpanjanganPengembanganTuks } from './perpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
