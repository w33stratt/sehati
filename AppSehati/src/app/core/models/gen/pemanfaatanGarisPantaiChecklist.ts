import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PemanfaatanGarisPantai;
    fkEntityId?: number;
}
