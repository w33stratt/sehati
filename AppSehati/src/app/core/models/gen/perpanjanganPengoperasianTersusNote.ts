import { PerpanjanganPengoperasianTersusStatus } from './perpanjanganPengoperasianTersusStatus';
import { PerpanjanganPengoperasianTersus } from './perpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganPengoperasianTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
