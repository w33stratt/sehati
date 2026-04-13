import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanProtection extends BaseEntity<number> { 
    description?: string;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
