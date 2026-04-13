import { PembangunanTuks } from './pembangunanTuks';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PembangunanTuks;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
