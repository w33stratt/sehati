import { PenyesuaianTuks } from './penyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
}
