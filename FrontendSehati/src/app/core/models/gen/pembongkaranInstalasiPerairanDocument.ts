import { PembongkaranInstalasiPerairanDocumentType } from './pembongkaranInstalasiPerairanDocumentType';
import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PembongkaranInstalasiPerairanDocumentType;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
