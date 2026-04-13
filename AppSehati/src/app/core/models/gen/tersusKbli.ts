import { Tersus } from './tersus';
import { Kbli } from './kbli';
import { BaseEntity } from './baseEntity';

export interface TersusKbli extends BaseEntity<number> { 
    tersus?: Tersus;
    fkTersusId?: number;
    kbli?: Kbli;
    fkKbliId?: string;
}
