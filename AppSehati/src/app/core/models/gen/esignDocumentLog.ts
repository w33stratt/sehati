import { EsignDocument } from './esignDocument';
import { BaseEntity } from './baseEntity';

export interface EsignDocumentLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: EsignDocument;
    fkEntityId?: number;
}
