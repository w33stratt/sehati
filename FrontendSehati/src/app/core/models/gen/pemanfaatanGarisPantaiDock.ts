import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { Dock } from './dock';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiDock extends BaseEntity<number> { 
    pemanfaatanGarisPantai?: PemanfaatanGarisPantai;
    fkEntityId?: number;
    dock?: Dock;
    fkDockId?: number;
}
