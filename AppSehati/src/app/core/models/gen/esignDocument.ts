import { Employee } from './employee';
import { Upload } from './upload';
import { EsignDocumentLog } from './esignDocumentLog';
import { BaseEntity } from './baseEntity';

export interface EsignDocument extends BaseEntity<number> { 
    name?: string;
    type?: number | null;
    signedAt?: Date | null;
    employee?: Employee;
    fkEmployeeId?: string;
    document?: Upload;
    fkDocumentId?: number;
    signed?: Upload;
    fkSignedId?: number | null;
    logs?: EsignDocumentLog[];
}
