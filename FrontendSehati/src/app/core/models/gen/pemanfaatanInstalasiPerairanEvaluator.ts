import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
