import { DredgingLocationType } from './dredgingLocationType';
import { KerjaKerukSpecification } from './kerjaKerukSpecification';
import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukActivity extends BaseEntity<number> { 
    dredgingLocationType?: DredgingLocationType;
    specifications?: KerjaKerukSpecification[];
    description?: string;
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
