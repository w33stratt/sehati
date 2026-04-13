import { LayananType } from './layananType';
import { BaseEntity } from './baseEntity';

export interface LayananCode extends BaseEntity<number> { 
    ossCode?: string;
    type?: LayananType;
}
