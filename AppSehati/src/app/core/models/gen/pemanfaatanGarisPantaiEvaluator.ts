import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: PemanfaatanGarisPantai;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
