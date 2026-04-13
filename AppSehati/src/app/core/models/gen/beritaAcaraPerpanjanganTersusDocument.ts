import { BeritaAcaraPerpanjanganTersusDocumentType } from './beritaAcaraPerpanjanganTersusDocumentType';
import { BeritaAcaraPerpanjanganTersus } from './beritaAcaraPerpanjanganTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPerpanjanganTersusDocumentType;
    entity?: BeritaAcaraPerpanjanganTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
