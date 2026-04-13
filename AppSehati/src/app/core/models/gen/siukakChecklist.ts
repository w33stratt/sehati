import { Siukak } from './siukak';
import { BaseEntity } from './baseEntity';

export interface SiukakChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: Siukak;
    fkEntityId?: number;
}
