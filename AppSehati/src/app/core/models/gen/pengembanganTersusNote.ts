import { PengembanganTersusStatus } from './pengembanganTersusStatus';
import { PengembanganTersus } from './pengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PengembanganTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PengembanganTersus;
    fkEntityId?: number;
}
