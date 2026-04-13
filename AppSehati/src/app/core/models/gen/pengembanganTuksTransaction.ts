import { PengembanganTuksStatus } from './pengembanganTuksStatus';
import { PengembanganTuks } from './pengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksTransaction extends BaseEntity<number> { 
    status?: PengembanganTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PengembanganTuks;
    fkEntityId?: number;
}
