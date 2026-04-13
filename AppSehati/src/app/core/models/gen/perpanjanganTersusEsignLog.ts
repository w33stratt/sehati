import { PerpanjanganTersus } from './perpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
}
