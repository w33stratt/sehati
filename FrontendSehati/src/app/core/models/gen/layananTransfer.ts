import { LayananType } from './layananType';
import { BaseEntity } from './baseEntity';

export interface LayananTransfer extends BaseEntity<number> { 
    number?: string;
    fromNib?: string;
    toNib?: string;
    type?: LayananType;
}
