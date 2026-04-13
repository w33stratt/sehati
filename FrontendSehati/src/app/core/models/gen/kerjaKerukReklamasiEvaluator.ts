import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiEvaluator extends BaseEntity<number> { 
    isLeader?: boolean;
    isDone?: boolean;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
