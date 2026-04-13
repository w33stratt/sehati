import { PerpanjanganTersus } from './perpanjanganTersus';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusEvaluator extends BaseEntity<number> { 
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
    isDone?: boolean;
}
