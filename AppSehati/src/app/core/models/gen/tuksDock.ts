import { Tuks } from './tuks';
import { Dock } from './dock';
import { BaseEntity } from './baseEntity';

export interface TuksDock extends BaseEntity<number> { 
    tuks?: Tuks;
    fkTuksId?: number;
    dock?: Dock;
    fkDockId?: number;
}
