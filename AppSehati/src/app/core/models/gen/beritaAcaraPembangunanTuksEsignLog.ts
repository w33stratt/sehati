import { BeritaAcaraPembangunanTuks } from './beritaAcaraPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPembangunanTuks;
    fkEntityId?: number;
}
