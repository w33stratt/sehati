import { KerjaReklamasiDocumentType } from './kerjaReklamasiDocumentType';
import { KerjaReklamasi } from './kerjaReklamasi';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: KerjaReklamasiDocumentType;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
