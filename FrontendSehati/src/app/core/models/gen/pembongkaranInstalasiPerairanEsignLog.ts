import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
