import { BeritaAcaraPerpanjanganPengoperasianTuks } from './beritaAcaraPerpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
