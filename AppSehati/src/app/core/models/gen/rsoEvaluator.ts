import { Rso } from './rso';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface RsoEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: Rso;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
