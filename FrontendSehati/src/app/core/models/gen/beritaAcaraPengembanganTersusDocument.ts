import { BeritaAcaraPengembanganTersusDocumentType } from './beritaAcaraPengembanganTersusDocumentType';
import { BeritaAcaraPengembanganTersus } from './beritaAcaraPengembanganTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPengembanganTersusDocumentType;
    entity?: BeritaAcaraPengembanganTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
