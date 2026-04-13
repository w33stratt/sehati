import { DredgingLocationType } from './dredgingLocationType';
import { KerjaKerukReklamasiSpecification } from './kerjaKerukReklamasiSpecification';
import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiActivity extends BaseEntity<number> { 
    dredgingLocationType?: DredgingLocationType;
    specifications?: KerjaKerukReklamasiSpecification[];
    description?: string;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
