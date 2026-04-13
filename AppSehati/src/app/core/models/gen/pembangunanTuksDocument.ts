import { PembangunanTuksDocumentType } from './pembangunanTuksDocumentType';
import { PembangunanTuks } from './pembangunanTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PembangunanTuksDocumentType;
    entity?: PembangunanTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
