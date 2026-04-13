import { BeritaAcaraPengoperasianTuks } from './beritaAcaraPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPengoperasianTuks;
    fkEntityId?: number;
}
