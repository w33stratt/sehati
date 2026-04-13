import { PemanfaatanInstalasiPerairanStatus } from './pemanfaatanInstalasiPerairanStatus';
import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanTransaction extends BaseEntity<number> { 
    status?: PemanfaatanInstalasiPerairanStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
}
