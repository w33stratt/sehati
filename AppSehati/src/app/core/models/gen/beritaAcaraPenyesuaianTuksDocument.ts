import { BeritaAcaraPenyesuaianTuksDocumentType } from './beritaAcaraPenyesuaianTuksDocumentType';
import { BeritaAcaraPenyesuaianTuks } from './beritaAcaraPenyesuaianTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPenyesuaianTuksDocumentType;
    entity?: BeritaAcaraPenyesuaianTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
