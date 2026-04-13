import { PengembanganTuksStatus } from './pengembanganTuksStatus';
import { PengembanganTuks } from './pengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PengembanganTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PengembanganTuks;
    fkEntityId?: number;
}
