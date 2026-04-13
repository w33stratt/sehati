import { SuttStatus } from './suttStatus';
import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: SuttStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: Sutt;
    fkEntityId?: number;
}
