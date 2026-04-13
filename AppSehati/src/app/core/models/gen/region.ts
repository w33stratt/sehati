import { BaseEntity } from './baseEntity';

export interface Region extends BaseEntity<string> { 
    name?: string;
    type?: number;
    isKelurahan?: boolean;
    parent?: Region;
    fkParentId?: string;
}
