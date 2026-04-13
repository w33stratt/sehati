import { PengembanganTersus } from './pengembanganTersus';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PengembanganTersus;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
