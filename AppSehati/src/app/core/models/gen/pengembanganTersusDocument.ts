import { PengembanganTersusDocumentType } from './pengembanganTersusDocumentType';
import { PengembanganTersus } from './pengembanganTersus';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PengembanganTersusDocumentType;
    entity?: PengembanganTersus;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
