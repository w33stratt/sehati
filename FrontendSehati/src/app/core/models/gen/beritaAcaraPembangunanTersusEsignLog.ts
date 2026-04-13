import { BeritaAcaraPembangunanTersus } from './beritaAcaraPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPembangunanTersus;
    fkEntityId?: number;
}
