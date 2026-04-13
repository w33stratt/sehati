import { PenyesuaianTuksStatus } from './penyesuaianTuksStatus';
import { PenyesuaianTuks } from './penyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksTransaction extends BaseEntity<number> { 
    status?: PenyesuaianTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
}
