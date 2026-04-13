import { EblankoDocumentType } from './eblankoDocumentType';
import { Eblanko } from './eblanko';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface EblankoDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: EblankoDocumentType;
    entity?: Eblanko;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
