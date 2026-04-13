import { SuttDocumentType } from './suttDocumentType';
import { Sutt } from './sutt';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface SuttDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: SuttDocumentType;
    entity?: Sutt;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
