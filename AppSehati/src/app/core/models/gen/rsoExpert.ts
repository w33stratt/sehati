import { RsoExpertTypes } from './rsoExpertTypes';
import { Rso } from './rso';
import { RsoExpertDocument } from './rsoExpertDocument';
import { BaseEntity } from './baseEntity';

export interface RsoExpert extends BaseEntity<number> { 
    type?: RsoExpertTypes;
    entity?: Rso;
    fkEntityId?: number;
    documents?: RsoExpertDocument[];
}
