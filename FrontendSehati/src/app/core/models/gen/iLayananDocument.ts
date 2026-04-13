import { Upload } from './upload';

export interface ILayananDocument { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    upload?: Upload;
    fkUploadId?: number;
}
