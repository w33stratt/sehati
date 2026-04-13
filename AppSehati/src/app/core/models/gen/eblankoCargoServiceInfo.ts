import { EblankoCargoServiceType } from './eblankoCargoServiceType';
import { EblankoCargoDestinationType } from './eblankoCargoDestinationType';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoCargoServiceInfo extends BaseEntity<number> { 
    type?: EblankoCargoServiceType;
    cargoType?: string;
    quantity?: number;
    unit?: string;
    destinationType?: EblankoCargoDestinationType;
    entity?: Eblanko;
    fkEntityId?: number;
}
