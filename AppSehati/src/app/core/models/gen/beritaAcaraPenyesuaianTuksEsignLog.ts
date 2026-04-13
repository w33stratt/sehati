import { BeritaAcaraPenyesuaianTuks } from './beritaAcaraPenyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPenyesuaianTuks;
    fkEntityId?: number;
}
