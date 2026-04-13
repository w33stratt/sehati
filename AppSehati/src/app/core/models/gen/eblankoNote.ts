import { EblankoStatus } from './eblankoStatus';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: EblankoStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: Eblanko;
    fkEntityId?: number;
}
