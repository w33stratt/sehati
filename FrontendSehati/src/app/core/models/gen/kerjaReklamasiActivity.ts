import { DredgingLocationType } from './dredgingLocationType';
import { KerjaReklamasiSpecification } from './kerjaReklamasiSpecification';
import { KerjaReklamasi } from './kerjaReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiActivity extends BaseEntity<number> { 
    dredgingLocationType?: DredgingLocationType;
    specifications?: KerjaReklamasiSpecification[];
    materialVolume?: number;
    description?: string;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
}
