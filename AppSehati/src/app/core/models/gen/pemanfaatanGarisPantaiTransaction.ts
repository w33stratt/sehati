import { PemanfaatanGarisPantaiStatus } from './pemanfaatanGarisPantaiStatus';
import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiTransaction extends BaseEntity<number> { 
    status?: PemanfaatanGarisPantaiStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PemanfaatanGarisPantai;
    fkEntityId?: number;
}
