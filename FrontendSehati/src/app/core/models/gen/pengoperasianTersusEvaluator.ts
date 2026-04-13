import { PengoperasianTersus } from './pengoperasianTersus';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PengoperasianTersus;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
