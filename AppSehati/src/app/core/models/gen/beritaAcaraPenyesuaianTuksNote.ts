import { BeritaAcaraPenyesuaianTuksStatus } from './beritaAcaraPenyesuaianTuksStatus';
import { BeritaAcaraPenyesuaianTuks } from './beritaAcaraPenyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPenyesuaianTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPenyesuaianTuks;
    fkEntityId?: number;
}
