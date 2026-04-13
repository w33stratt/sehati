import { PembangunanTersus } from './pembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PembangunanTersus;
    fkEntityId?: number;
}
