import { BeritaAcaraPerpanjanganTersusStatus } from './beritaAcaraPerpanjanganTersusStatus';
import { BeritaAcaraPerpanjanganTersus } from './beritaAcaraPerpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganTersus;
    fkEntityId?: number;
}
