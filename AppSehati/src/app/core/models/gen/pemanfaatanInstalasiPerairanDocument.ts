import { PemanfaatanInstalasiPerairanDocumentType } from './pemanfaatanInstalasiPerairanDocumentType';
import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PemanfaatanInstalasiPerairanDocumentType;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
