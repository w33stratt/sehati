import { BeritaAcaraPengoperasianTersus } from './beritaAcaraPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPengoperasianTersus;
    fkEntityId?: number;
}
