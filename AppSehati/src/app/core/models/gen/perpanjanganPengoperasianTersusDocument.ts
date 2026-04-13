import { PerpanjanganPengoperasianTersusDocumentType } from './perpanjanganPengoperasianTersusDocumentType';
import { PerpanjanganPengoperasianTersus } from './perpanjanganPengoperasianTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganPengoperasianTersusDocumentType;
    entity?: PerpanjanganPengoperasianTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
