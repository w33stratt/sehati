import { PembangunanInstalasiPerairanProtection } from './pembangunanInstalasiPerairanProtection';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanOtherProtection extends BaseEntity<number> { 
    description?: string;
    entity?: PembangunanInstalasiPerairanProtection;
    fkEntityId?: number;
}
