import { PerpanjanganPengoperasianTuksDocumentType } from './perpanjanganPengoperasianTuksDocumentType';
import { PerpanjanganPengoperasianTuks } from './perpanjanganPengoperasianTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganPengoperasianTuksDocumentType;
    entity?: PerpanjanganPengoperasianTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
