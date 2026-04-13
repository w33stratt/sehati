import { PenyesuaianTuksStatus } from './penyesuaianTuksStatus';
import { PenyesuaianTuks } from './penyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PenyesuaianTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
}
