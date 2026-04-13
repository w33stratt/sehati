import { PerpanjanganPembangunanTersusDocumentType } from './perpanjanganPembangunanTersusDocumentType';
import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganPembangunanTersusDocumentType;
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
