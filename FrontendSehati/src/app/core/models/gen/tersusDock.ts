import { Tersus } from './tersus';
import { Dock } from './dock';
import { BaseEntity } from './baseEntity';

export interface TersusDock extends BaseEntity<number> { 
    tersus?: Tersus;
    fkTersusId?: number;
    dock?: Dock;
    fkDockId?: number;
}
