import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
