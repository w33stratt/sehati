import { PengoperasianTersusStatus } from './pengoperasianTersusStatus';
import { PengoperasianTersus } from './pengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PengoperasianTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PengoperasianTersus;
    fkEntityId?: number;
}
