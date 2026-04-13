import { PenyesuaianTersus } from './penyesuaianTersus';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
