import { BeritaAcaraPenyesuaianTersusDocumentType } from './beritaAcaraPenyesuaianTersusDocumentType';
import { BeritaAcaraPenyesuaianTersus } from './beritaAcaraPenyesuaianTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPenyesuaianTersusDocumentType;
    entity?: BeritaAcaraPenyesuaianTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
