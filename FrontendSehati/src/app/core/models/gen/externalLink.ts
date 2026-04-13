import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface ExternalLink extends BaseEntity<number> { 
    name?: string;
    description?: string;
    url?: string;
    isPublished?: boolean;
    order?: number;
    image?: Upload;
    fkImageId?: number | null;
}
