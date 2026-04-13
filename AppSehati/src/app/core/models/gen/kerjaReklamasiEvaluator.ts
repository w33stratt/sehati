import { KerjaReklamasi } from './kerjaReklamasi';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
