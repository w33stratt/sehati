import { PenyesuaianTuks } from './penyesuaianTuks';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
