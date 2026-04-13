import { PerpanjanganPembangunanTersusStatus } from './perpanjanganPembangunanTersusStatus';
import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganPembangunanTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
