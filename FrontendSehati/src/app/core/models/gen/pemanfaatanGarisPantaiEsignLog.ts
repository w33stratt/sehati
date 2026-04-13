import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PemanfaatanGarisPantai;
    fkEntityId?: number;
}
