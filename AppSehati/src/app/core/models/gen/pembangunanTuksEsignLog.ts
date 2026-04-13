import { PembangunanTuks } from './pembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PembangunanTuks;
    fkEntityId?: number;
}
