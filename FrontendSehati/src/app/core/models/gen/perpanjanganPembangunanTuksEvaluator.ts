import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
