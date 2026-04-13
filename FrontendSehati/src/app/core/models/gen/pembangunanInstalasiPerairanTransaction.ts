import { PembangunanInstalasiPerairanStatus } from './pembangunanInstalasiPerairanStatus';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanTransaction extends BaseEntity<number> { 
    status?: PembangunanInstalasiPerairanStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
