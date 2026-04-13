import { TersusDocumentType } from './tersusDocumentType';
import { Tersus } from './tersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface TersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: TersusDocumentType;
    entity?: Tersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
