import { BeritaAcaraPengoperasianTersusStatus } from './beritaAcaraPengoperasianTersusStatus';
import { BeritaAcaraPengoperasianTersus } from './beritaAcaraPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPengoperasianTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPengoperasianTersus;
    fkEntityId?: number;
}
