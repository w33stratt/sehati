import { BeritaAcaraPerpanjanganPengembanganTersus } from './beritaAcaraPerpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
