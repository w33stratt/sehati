import { PenyesuaianTersusDocumentType } from './penyesuaianTersusDocumentType';
import { PenyesuaianTersus } from './penyesuaianTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PenyesuaianTersusDocumentType;
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
