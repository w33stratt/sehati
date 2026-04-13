import { BeritaAcaraPengoperasianTersusDocumentType } from './beritaAcaraPengoperasianTersusDocumentType';
import { BeritaAcaraPengoperasianTersus } from './beritaAcaraPengoperasianTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPengoperasianTersusDocumentType;
    entity?: BeritaAcaraPengoperasianTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
