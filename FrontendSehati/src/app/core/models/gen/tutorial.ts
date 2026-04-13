import { Upload } from './upload';
import { BaseEntity } from './baseEntity';

export interface Tutorial extends BaseEntity<number> { 
    name?: string;
    isPublished?: boolean;
    order?: number;
    thumbnail?: Upload;
    fkThumbnailId?: number | null;
    video?: Upload;
    fkVideoId?: number | null;
}
