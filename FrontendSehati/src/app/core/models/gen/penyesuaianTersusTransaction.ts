import { PenyesuaianTersusStatus } from './penyesuaianTersusStatus';
import { PenyesuaianTersus } from './penyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusTransaction extends BaseEntity<number> { 
    status?: PenyesuaianTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
}
