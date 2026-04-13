import { Upload } from './upload';
import { Service } from './service';
import { BaseEntity } from './baseEntity';

export interface ServiceCategory extends BaseEntity<number> { 
    name?: string;
    description?: string;
    isPublished?: boolean;
    order?: number;
    icon?: Upload;
    fkIconId?: number | null;
    services?: Service[];
}
