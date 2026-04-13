import { KerjaKerukReklamasiDocumentType } from './kerjaKerukReklamasiDocumentType';
import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: KerjaKerukReklamasiDocumentType;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
