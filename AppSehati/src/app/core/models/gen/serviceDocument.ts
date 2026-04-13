import { Service } from './service';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface ServiceDocument extends BaseEntity<number> { 
    title?: string;
    uploadDate?: Date;
    service?: Service;
    fkServiceId?: number;
    document?: Upload;
    fkDocumentId?: number | null;
}
