import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
