import { PenyesuaianTuksDocumentType } from './penyesuaianTuksDocumentType';
import { PenyesuaianTuks } from './penyesuaianTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PenyesuaianTuksDocumentType;
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
