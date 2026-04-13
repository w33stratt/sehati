import { SiukakStatus } from './siukakStatus';
import { Siukak } from './siukak';
import { BaseEntity } from './baseEntity';

export interface SiukakTransaction extends BaseEntity<number> { 
    status?: SiukakStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: Siukak;
    fkEntityId?: number;
}
