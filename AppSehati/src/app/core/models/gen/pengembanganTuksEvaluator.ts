import { PengembanganTuks } from './pengembanganTuks';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PengembanganTuks;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
