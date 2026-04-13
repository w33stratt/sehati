import { UploadType } from './uploadType';

export interface UploadFileDto { 
    type?: UploadType;
    file?: File;
}
