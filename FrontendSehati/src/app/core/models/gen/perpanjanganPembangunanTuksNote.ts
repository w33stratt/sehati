import { PerpanjanganPembangunanTuksStatus } from './perpanjanganPembangunanTuksStatus';
import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PerpanjanganPembangunanTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
