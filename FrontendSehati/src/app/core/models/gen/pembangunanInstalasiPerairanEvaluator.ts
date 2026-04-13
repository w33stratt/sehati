import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
