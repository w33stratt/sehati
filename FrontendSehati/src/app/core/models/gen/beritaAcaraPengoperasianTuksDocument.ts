import { BeritaAcaraPengoperasianTuksDocumentType } from './beritaAcaraPengoperasianTuksDocumentType';
import { BeritaAcaraPengoperasianTuks } from './beritaAcaraPengoperasianTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPengoperasianTuksDocumentType;
    entity?: BeritaAcaraPengoperasianTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
