import { BeritaAcaraPembangunanTuksStatus } from './beritaAcaraPembangunanTuksStatus';
import { BeritaAcaraPembangunanTuks } from './beritaAcaraPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPembangunanTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPembangunanTuks;
    fkEntityId?: number;
}
