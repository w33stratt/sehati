import { PembangunanTersusDocumentType } from './pembangunanTersusDocumentType';
import { PembangunanTersus } from './pembangunanTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PembangunanTersusDocumentType;
    entity?: PembangunanTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
