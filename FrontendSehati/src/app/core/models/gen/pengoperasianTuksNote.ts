import { PengoperasianTuksStatus } from './pengoperasianTuksStatus';
import { PengoperasianTuks } from './pengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PengoperasianTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PengoperasianTuks;
    fkEntityId?: number;
}
