import { PerpanjanganPembangunanTuksDocumentType } from './perpanjanganPembangunanTuksDocumentType';
import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganPembangunanTuksDocumentType;
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
