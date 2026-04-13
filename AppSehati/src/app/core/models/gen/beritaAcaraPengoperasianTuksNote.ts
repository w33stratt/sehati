import { BeritaAcaraPengoperasianTuksStatus } from './beritaAcaraPengoperasianTuksStatus';
import { BeritaAcaraPengoperasianTuks } from './beritaAcaraPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPengoperasianTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPengoperasianTuks;
    fkEntityId?: number;
}
