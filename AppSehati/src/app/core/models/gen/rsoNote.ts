import { RsoStatus } from './rsoStatus';
import { Rso } from './rso';
import { BaseEntity } from './baseEntity';

export interface RsoNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: RsoStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: Rso;
    fkEntityId?: number;
}
