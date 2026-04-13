import { BeritaAcaraPenyesuaianTersusStatus } from './beritaAcaraPenyesuaianTersusStatus';
import { BeritaAcaraPenyesuaianTersus } from './beritaAcaraPenyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPenyesuaianTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPenyesuaianTersus;
    fkEntityId?: number;
}
