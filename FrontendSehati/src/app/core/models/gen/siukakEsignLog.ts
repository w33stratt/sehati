import { Siukak } from './siukak';
import { BaseEntity } from './baseEntity';

export interface SiukakEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: Siukak;
    fkEntityId?: number;
}
