import { PengoperasianTersusDocumentType } from './pengoperasianTersusDocumentType';
import { PengoperasianTersus } from './pengoperasianTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PengoperasianTersusDocumentType;
    entity?: PengoperasianTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
