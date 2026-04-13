import { BeritaAcaraPerpanjanganPengembanganTersusDocumentType } from './beritaAcaraPerpanjanganPengembanganTersusDocumentType';
import { BeritaAcaraPerpanjanganPengembanganTersus } from './beritaAcaraPerpanjanganPengembanganTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganPengembanganTersusDocumentType;
    entity?: BeritaAcaraPerpanjanganPengembanganTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
