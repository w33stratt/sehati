import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: Sutt;
    fkEntityId?: number;
}
