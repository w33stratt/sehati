import { LayananType } from './layananType';
import { BaseEntity } from './baseEntity';

export interface LayananChecklist extends BaseEntity<number> { 
    key?: string;
    label?: string;
    type?: LayananType;
    order?: number;
}
