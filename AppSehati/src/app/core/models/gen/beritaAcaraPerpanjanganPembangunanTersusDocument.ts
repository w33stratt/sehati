import { BeritaAcaraPerpanjanganPembangunanTersusDocumentType } from './beritaAcaraPerpanjanganPembangunanTersusDocumentType';
import { BeritaAcaraPerpanjanganPembangunanTersus } from './beritaAcaraPerpanjanganPembangunanTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganPembangunanTersusDocumentType;
    entity?: BeritaAcaraPerpanjanganPembangunanTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
