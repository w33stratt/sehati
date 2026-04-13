import { BeritaAcaraPerpanjanganPengembanganTuksDocumentType } from './beritaAcaraPerpanjanganPengembanganTuksDocumentType';
import { BeritaAcaraPerpanjanganPengembanganTuks } from './beritaAcaraPerpanjanganPengembanganTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganPengembanganTuksDocumentType;
    entity?: BeritaAcaraPerpanjanganPengembanganTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
