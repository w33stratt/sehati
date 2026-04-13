import { UploadType } from './uploadType';
import { BaseEntity } from './baseEntity';

export interface Upload extends BaseEntity<number> { 
    url?: string;
    thumbnailUrl?: string;
    name?: string;
    size?: number;
    type?: UploadType;
}
