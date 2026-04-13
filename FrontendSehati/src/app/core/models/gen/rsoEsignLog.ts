import { Rso } from './rso';
import { BaseEntity } from './baseEntity';

export interface RsoEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: Rso;
    fkEntityId?: number;
}
