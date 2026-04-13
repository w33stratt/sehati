import { PengoperasianTuksDocumentType } from './pengoperasianTuksDocumentType';
import { PengoperasianTuks } from './pengoperasianTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: PengoperasianTuksDocumentType;
    entity?: PengoperasianTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
