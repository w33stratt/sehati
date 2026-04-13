import { BeritaAcaraPenyesuaianTersusStatus } from './beritaAcaraPenyesuaianTersusStatus';
import { BeritaAcaraPenyesuaianTersus } from './beritaAcaraPenyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPenyesuaianTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPenyesuaianTersus;
    fkEntityId?: number;
}
