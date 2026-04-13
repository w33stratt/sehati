import { PenyesuaianTersus } from './penyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
}
