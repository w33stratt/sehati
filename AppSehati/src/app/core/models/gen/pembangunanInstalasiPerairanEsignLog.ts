import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
