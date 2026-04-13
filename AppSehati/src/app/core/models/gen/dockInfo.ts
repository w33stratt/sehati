import { Dock } from './dock';
import { BaseEntity } from './baseEntity';

export interface DockInfo extends BaseEntity<number> { 
    key?: string;
    stringValue?: string;
    numberValue?: number | null;
    isString?: boolean;
    dock?: Dock;
    fkDockId?: number;
    sortOrder?: number;
}
