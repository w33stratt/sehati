import { PembangunanInstalasiPerairanStatus } from './pembangunanInstalasiPerairanStatus';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PembangunanInstalasiPerairanStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
