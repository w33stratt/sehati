import { PerpanjanganPengembanganTersusDocumentType } from './perpanjanganPengembanganTersusDocumentType';
import { PerpanjanganPengembanganTersus } from './perpanjanganPengembanganTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganPengembanganTersusDocumentType;
    entity?: PerpanjanganPengembanganTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
