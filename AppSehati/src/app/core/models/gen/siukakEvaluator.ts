import { Siukak } from './siukak';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface SiukakEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: Siukak;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
