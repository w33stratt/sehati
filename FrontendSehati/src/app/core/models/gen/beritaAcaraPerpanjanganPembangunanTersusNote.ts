import { BeritaAcaraPerpanjanganPembangunanTersusStatus } from './beritaAcaraPerpanjanganPembangunanTersusStatus';
import { BeritaAcaraPerpanjanganPembangunanTersus } from './beritaAcaraPerpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganPembangunanTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
