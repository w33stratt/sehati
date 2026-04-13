import { BeritaAcaraPerpanjanganTersus } from './beritaAcaraPerpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPerpanjanganTersus;
    fkEntityId?: number;
}
