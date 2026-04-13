import { SiukakExpertTypes } from './siukakExpertTypes';
import { Upload } from './upload';
import { Siukak } from './siukak';
import { BaseEntity } from './baseEntity';

export interface SiukakExpert extends BaseEntity<number> { 
    code?: string;
    type?: SiukakExpertTypes;
    lastCertificateNumber?: string;
    certificateName?: string;
    name?: string;
    position?: string;
    document?: Upload;
    fkDocumentId?: number;
    entity?: Siukak;
    fkEntityId?: number;
}
