import { PemanfaatanGarisPantaiStatus } from './pemanfaatanGarisPantaiStatus';
import { PemanfaatanGarisPantai } from './pemanfaatanGarisPantai';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanGarisPantaiNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: PemanfaatanGarisPantaiStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: PemanfaatanGarisPantai;
    fkEntityId?: number;
}
