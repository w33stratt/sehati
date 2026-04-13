import { BeritaAcaraPembangunanTersusStatus } from './beritaAcaraPembangunanTersusStatus';
import { BeritaAcaraPembangunanTersus } from './beritaAcaraPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPembangunanTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPembangunanTersus;
    fkEntityId?: number;
}
