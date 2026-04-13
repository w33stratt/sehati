import { KerjaKerukDocumentType } from './kerjaKerukDocumentType';
import { KerjaKeruk } from './kerjaKeruk';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: KerjaKerukDocumentType;
    entity?: KerjaKeruk;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
