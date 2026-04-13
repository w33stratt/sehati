import { PengembanganTuks } from './pengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PengembanganTuks;
    fkEntityId?: number;
}
