import { EblankoCargoClassification } from './eblankoCargoClassification';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoStevedoringServiceInfo extends BaseEntity<number> { 
    cargoClassification?: EblankoCargoClassification;
    cargoName?: string;
    cargoQuantity?: number;
    cargoUnit?: string;
    workerQuantity?: number;
    equipment?: string;
    isLoading?: boolean;
    entity?: Eblanko;
    fkEntityId?: number;
}
