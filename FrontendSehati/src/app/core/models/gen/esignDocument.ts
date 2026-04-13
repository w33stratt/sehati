import { Employee } from './employee';
import { Upload } from './upload';
import { EsignDocumentLog } from './esignDocumentLog';
import { BaseEntity } from './baseEntity';

export interface EsignDocument extends BaseEntity<number> { 
    name?: string;
    description?: string;
    signedAt?: Date | null;
    sender?: Employee;
    fkSenderId?: string;
    receiver?: Employee;
    fkReceiverId?: string;
    document?: Upload;
    fkDocumentId?: number;
    signed?: Upload;
    fkSignedId?: number | null;
    logs?: EsignDocumentLog[];
}
