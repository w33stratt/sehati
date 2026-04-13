import { PengoperasianTuks } from './pengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PengoperasianTuks;
    fkEntityId?: number;
}
