import { SiukakStatus } from './siukakStatus';
import { Siukak } from './siukak';
import { BaseEntity } from './baseEntity';

export interface SiukakNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: SiukakStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: Siukak;
    fkEntityId?: number;
}
