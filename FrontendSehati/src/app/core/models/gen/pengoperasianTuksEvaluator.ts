import { PengoperasianTuks } from './pengoperasianTuks';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTuksEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PengoperasianTuks;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
