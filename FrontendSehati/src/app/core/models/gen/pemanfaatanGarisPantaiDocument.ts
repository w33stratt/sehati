import { PemanfaatanGarisPantaiDocumentType } from './pemanfaatanGarisPantaiDocumentType';
import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PemanfaatanGarisPantaiDocumentType;
    entity?: PemanfaatanGarisPantai;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
