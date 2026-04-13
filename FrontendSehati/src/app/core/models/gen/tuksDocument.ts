import { TuksDocumentType } from './tuksDocumentType';
import { Tuks } from './tuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface TuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: TuksDocumentType;
    entity?: Tuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
