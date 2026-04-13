import { BeritaAcaraPerpanjanganPengoperasianTersusStatus } from './beritaAcaraPerpanjanganPengoperasianTersusStatus';
import { BeritaAcaraPerpanjanganPengoperasianTersus } from './beritaAcaraPerpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganPengoperasianTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
