import { RsoDocumentType } from './rsoDocumentType';
import { RsoExpert } from './rsoExpert';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface RsoExpertDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: RsoDocumentType;
    entity?: RsoExpert;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
