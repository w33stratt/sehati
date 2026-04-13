import { PemanfaatanInstalasiPerairanStatus } from './pemanfaatanInstalasiPerairanStatus';
import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PemanfaatanInstalasiPerairanStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
}
