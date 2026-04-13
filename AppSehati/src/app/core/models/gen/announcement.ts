import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface Announcement extends BaseEntity<number> { 
    title?: string;
    description?: string;
    startDate?: Date;
    endDate?: Date;
    isPublished?: boolean;
    order?: number;
    image?: Upload;
    fkImageId?: number | null;
}
