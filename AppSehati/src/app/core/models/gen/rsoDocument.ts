import { RsoDocumentType } from './rsoDocumentType';
import { Rso } from './rso';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface RsoDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: RsoDocumentType;
    entity?: Rso;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
