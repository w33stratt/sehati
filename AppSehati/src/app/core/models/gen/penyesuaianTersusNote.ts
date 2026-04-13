import { PenyesuaianTersusStatus } from './penyesuaianTersusStatus';
import { PenyesuaianTersus } from './penyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PenyesuaianTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
}
