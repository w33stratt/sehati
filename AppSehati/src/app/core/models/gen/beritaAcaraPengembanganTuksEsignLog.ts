import { BeritaAcaraPengembanganTuks } from './beritaAcaraPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: BeritaAcaraPengembanganTuks;
    fkEntityId?: number;
}
