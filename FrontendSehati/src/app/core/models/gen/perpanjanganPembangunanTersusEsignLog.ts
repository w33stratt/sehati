import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
