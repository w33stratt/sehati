import { PerpanjanganPengembanganTersusStatus } from './perpanjanganPengembanganTersusStatus';
import { PerpanjanganPengembanganTersus } from './perpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganPengembanganTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
