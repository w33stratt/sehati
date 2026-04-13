import { BeritaAcaraPembangunanTuksDocumentType } from './beritaAcaraPembangunanTuksDocumentType';
import { BeritaAcaraPembangunanTuks } from './beritaAcaraPembangunanTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPembangunanTuksDocumentType;
    entity?: BeritaAcaraPembangunanTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
