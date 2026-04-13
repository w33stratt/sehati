import { Tuks } from './tuks';
import { Kbli } from './kbli';
import { BaseEntity } from './baseEntity';

export interface TuksKbli extends BaseEntity<number> { 
    tuks?: Tuks;
    fkTuksId?: number;
    kbli?: Kbli;
    fkKbliId?: string;
}
