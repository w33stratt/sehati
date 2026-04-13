import { PerpanjanganPengoperasianTuksStatus } from './perpanjanganPengoperasianTuksStatus';
import { PerpanjanganPengoperasianTuks } from './perpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganPengoperasianTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
