import { Sutt } from './sutt';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface SuttEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: Sutt;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
