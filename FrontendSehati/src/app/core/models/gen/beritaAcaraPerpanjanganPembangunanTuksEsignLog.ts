import { BeritaAcaraPerpanjanganPembangunanTuks } from './beritaAcaraPerpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
