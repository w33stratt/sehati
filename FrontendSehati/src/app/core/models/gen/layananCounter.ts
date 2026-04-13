import { LayananType } from './layananType';
import { BaseEntity } from './baseEntity';

export interface LayananCounter extends BaseEntity<number> { 
    year?: number;
    type?: LayananType;
    satuanKerjaCode?: string;
    format?: string;
    isPermit?: boolean;
    counter?: number;
}
