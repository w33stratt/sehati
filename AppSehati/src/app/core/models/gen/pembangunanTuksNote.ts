import { PembangunanTuksStatus } from './pembangunanTuksStatus';
import { PembangunanTuks } from './pembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PembangunanTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PembangunanTuks;
    fkEntityId?: number;
}
