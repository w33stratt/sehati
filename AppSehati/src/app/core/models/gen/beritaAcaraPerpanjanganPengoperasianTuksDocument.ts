import { BeritaAcaraPerpanjanganPengoperasianTuksDocumentType } from './beritaAcaraPerpanjanganPengoperasianTuksDocumentType';
import { BeritaAcaraPerpanjanganPengoperasianTuks } from './beritaAcaraPerpanjanganPengoperasianTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganPengoperasianTuksDocumentType;
    entity?: BeritaAcaraPerpanjanganPengoperasianTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
