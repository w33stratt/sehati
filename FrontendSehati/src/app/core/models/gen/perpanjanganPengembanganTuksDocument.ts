import { PerpanjanganPengembanganTuksDocumentType } from './perpanjanganPengembanganTuksDocumentType';
import { PerpanjanganPengembanganTuks } from './perpanjanganPengembanganTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PerpanjanganPengembanganTuksDocumentType;
    entity?: PerpanjanganPengembanganTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
