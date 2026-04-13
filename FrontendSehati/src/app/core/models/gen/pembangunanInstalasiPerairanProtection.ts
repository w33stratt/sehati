import { PembangunanInstalasiPerairanOtherProtection } from './pembangunanInstalasiPerairanOtherProtection';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanProtection extends BaseEntity<number> { 
    description?: string;
    otherDescriptions?: PembangunanInstalasiPerairanOtherProtection[];
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
