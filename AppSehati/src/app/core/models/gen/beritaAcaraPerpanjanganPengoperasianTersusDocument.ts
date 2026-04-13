import { BeritaAcaraPerpanjanganPengoperasianTersusDocumentType } from './beritaAcaraPerpanjanganPengoperasianTersusDocumentType';
import { BeritaAcaraPerpanjanganPengoperasianTersus } from './beritaAcaraPerpanjanganPengoperasianTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganPengoperasianTersusDocumentType;
    entity?: BeritaAcaraPerpanjanganPengoperasianTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
