import { BeritaAcaraPenyesuaianTuksStatus } from './beritaAcaraPenyesuaianTuksStatus';
import { BeritaAcaraPenyesuaianTuks } from './beritaAcaraPenyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPenyesuaianTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPenyesuaianTuks;
    fkEntityId?: number;
}
