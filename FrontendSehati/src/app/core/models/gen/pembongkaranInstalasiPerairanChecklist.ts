import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
