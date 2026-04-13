import { PembangunanTersusStatus } from './pembangunanTersusStatus';
import { PembangunanTersus } from './pembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PembangunanTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PembangunanTersus;
    fkEntityId?: number;
}
