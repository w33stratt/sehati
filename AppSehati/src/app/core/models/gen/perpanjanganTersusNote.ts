import { PerpanjanganTersusStatus } from './perpanjanganTersusStatus';
import { PerpanjanganTersus } from './perpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
}
