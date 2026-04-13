import { Salvage } from './salvage';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface SalvageEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: Salvage;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
