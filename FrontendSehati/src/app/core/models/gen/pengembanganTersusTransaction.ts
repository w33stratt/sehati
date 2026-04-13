import { PengembanganTersusStatus } from './pengembanganTersusStatus';
import { PengembanganTersus } from './pengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusTransaction extends BaseEntity<number> { 
    status?: PengembanganTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PengembanganTersus;
    fkEntityId?: number;
}
