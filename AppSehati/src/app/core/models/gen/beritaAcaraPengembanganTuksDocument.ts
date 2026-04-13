import { BeritaAcaraPengembanganTuksDocumentType } from './beritaAcaraPengembanganTuksDocumentType';
import { BeritaAcaraPengembanganTuks } from './beritaAcaraPengembanganTuks';
import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTuksDocument extends BaseEntity<number> { 
    number?: string;
    date?: Date | null;
    expiredDate?: Date | null;
    isLifetime?: boolean | null;
    issuer?: string;
    description?: string;
    type?: BeritaAcaraPengembanganTuksDocumentType;
    entity?: BeritaAcaraPengembanganTuks;
    fkEntityId?: number;
    upload?: Upload;
    fkUploadId?: number;
}
