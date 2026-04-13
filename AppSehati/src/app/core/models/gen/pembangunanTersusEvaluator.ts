import { PembangunanTersus } from './pembangunanTersus';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PembangunanTersus;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
