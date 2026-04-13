import { PengembanganTuksDocumentType } from './pengembanganTuksDocumentType';
import { PengembanganTuks } from './pengembanganTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PengembanganTuksDocumentType;
    entity?: PengembanganTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
