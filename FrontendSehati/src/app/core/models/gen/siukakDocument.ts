import { SiukakDocumentType } from './siukakDocumentType';
import { Siukak } from './siukak';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface SiukakDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: SiukakDocumentType;
    entity?: Siukak;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
