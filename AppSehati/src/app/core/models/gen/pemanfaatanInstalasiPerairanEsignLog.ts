import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
}
