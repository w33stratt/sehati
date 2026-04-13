import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface Carousel extends BaseEntity<number> { 
    title?: string;
    description?: string;
    isPublished?: boolean;
    order?: number;
    image?: Upload;
    fkImageId?: number | null;
}
