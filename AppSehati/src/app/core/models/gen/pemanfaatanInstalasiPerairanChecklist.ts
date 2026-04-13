import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
}
