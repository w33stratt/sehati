import { PengoperasianTersus } from './pengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PengoperasianTersus;
    fkEntityId?: number;
}
