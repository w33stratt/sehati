import { PembangunanInstalasiPerairanDocumentType } from './pembangunanInstalasiPerairanDocumentType';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PembangunanInstalasiPerairanDocumentType;
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
