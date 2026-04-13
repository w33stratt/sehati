import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
