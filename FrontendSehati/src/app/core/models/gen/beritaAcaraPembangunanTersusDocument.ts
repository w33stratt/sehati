import { BeritaAcaraPembangunanTersusDocumentType } from './beritaAcaraPembangunanTersusDocumentType';
import { BeritaAcaraPembangunanTersus } from './beritaAcaraPembangunanTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPembangunanTersusDocumentType;
    entity?: BeritaAcaraPembangunanTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
