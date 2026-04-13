import { BeritaAcaraPerpanjanganPembangunanTersus } from './beritaAcaraPerpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
