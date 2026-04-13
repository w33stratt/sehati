import { BaseEntity } from './baseEntity';

export interface BillingCounter extends BaseEntity<number> { 
    satuanKerjaCode?: string;
    format?: string;
    year?: number;
    counter?: number;
}
