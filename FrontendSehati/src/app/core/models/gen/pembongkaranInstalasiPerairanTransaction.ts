import { PembongkaranInstalasiPerairanStatus } from './pembongkaranInstalasiPerairanStatus';
import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanTransaction extends BaseEntity<number> { 
    status?: PembongkaranInstalasiPerairanStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
