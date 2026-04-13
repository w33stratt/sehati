import { BeritaAcaraPerpanjanganPembangunanTuksDocumentType } from './beritaAcaraPerpanjanganPembangunanTuksDocumentType';
import { BeritaAcaraPerpanjanganPembangunanTuks } from './beritaAcaraPerpanjanganPembangunanTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganPembangunanTuksDocumentType;
    entity?: BeritaAcaraPerpanjanganPembangunanTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
