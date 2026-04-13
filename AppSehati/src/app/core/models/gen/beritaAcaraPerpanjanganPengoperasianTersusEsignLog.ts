import { BeritaAcaraPerpanjanganPengoperasianTersus } from './beritaAcaraPerpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
