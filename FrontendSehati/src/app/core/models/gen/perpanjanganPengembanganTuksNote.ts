import { PerpanjanganPengembanganTuksStatus } from './perpanjanganPengembanganTuksStatus';
import { PerpanjanganPengembanganTuks } from './perpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganPengembanganTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
