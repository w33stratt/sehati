import { BeritaAcaraPenyesuaianTersus } from './beritaAcaraPenyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPenyesuaianTersus;
    fkEntityId?: number;
}
