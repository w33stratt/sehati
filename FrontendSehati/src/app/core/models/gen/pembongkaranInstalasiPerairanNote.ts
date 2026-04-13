import { PembongkaranInstalasiPerairanStatus } from './pembongkaranInstalasiPerairanStatus';
import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PembongkaranInstalasiPerairanStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
