import { SalvageDocumentType } from './salvageDocumentType';
import { Salvage } from './salvage';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface SalvageDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: SalvageDocumentType;
    entity?: Salvage;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
