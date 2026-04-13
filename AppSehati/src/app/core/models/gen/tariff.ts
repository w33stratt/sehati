import { BaseEntity } from './baseEntity';

export interface Tariff extends BaseEntity<number> { 
    path?: string;
    description?: string;
    fullDescription?: string;
    code?: string;
    echelonCode?: string;
    satkerCode?: string;
    ppCode?: string;
    pnbpType?: string;
    mpnCode?: string;
    currencyCode?: string;
    accountCode?: string;
    accountName?: string;
    unit?: string;
    nominal?: number | null;
    percentage?: number | null;
    isActive?: boolean;
    parent?: Tariff;
    fkParentId?: number | null;
}
