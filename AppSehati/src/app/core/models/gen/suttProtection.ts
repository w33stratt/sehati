import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttProtection extends BaseEntity<number> { 
    description?: string;
    entity?: Sutt;
    fkEntityId?: number;
}
