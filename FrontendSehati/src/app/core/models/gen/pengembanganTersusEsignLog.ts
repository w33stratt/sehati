import { PengembanganTersus } from './pengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PengembanganTersus;
    fkEntityId?: number;
}
