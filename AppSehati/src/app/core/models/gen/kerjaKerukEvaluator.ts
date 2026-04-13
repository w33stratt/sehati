import { KerjaKeruk } from './kerjaKeruk';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: KerjaKeruk;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
