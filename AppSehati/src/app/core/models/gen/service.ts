import { Upload } from './upload';
import { ServiceCategory } from './serviceCategory';
import { SatuanKerja } from './satuanKerja';
import { ServiceDocument } from './serviceDocument';
import { BaseEntity } from './baseEntity';

export interface Service extends BaseEntity<number> { 
    name?: string;
    description?: string;
    url?: string;
    isPublished?: boolean;
    order?: number;
    icon?: Upload;
    fkIconId?: number | null;
    serviceCategory?: ServiceCategory;
    fkServiceCategoryId?: number | null;
    satuanKerja?: SatuanKerja;
    fkSatuanKerjaId?: string;
    documents?: ServiceDocument[];
}
