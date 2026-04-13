import { PerpanjanganPengembanganTersus } from './perpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
