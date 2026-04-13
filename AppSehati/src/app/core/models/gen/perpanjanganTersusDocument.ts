import { PerpanjanganTersusDocumentType } from './perpanjanganTersusDocumentType';
import { PerpanjanganTersus } from './perpanjanganTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganTersusDocumentType;
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
