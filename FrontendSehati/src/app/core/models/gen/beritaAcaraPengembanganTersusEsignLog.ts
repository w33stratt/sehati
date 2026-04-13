import { BeritaAcaraPengembanganTersus } from './beritaAcaraPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPengembanganTersus;
    fkEntityId?: number;
}
