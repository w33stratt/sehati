import { PembangunanTuksStatus } from './pembangunanTuksStatus';
import { PembangunanTuks } from './pembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksTransaction extends BaseEntity<number> { 
    status?: PembangunanTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PembangunanTuks;
    fkEntityId?: number;
}
