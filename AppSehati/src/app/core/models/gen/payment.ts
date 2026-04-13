import { SimponiBilling } from './simponiBilling';
import { PaymentDetail } from './paymentDetail';
import { BaseEntity } from './baseEntity';

export interface Payment extends BaseEntity<number> { 
    date?: Date;
    echelonCode?: string;
    satkerCode?: string;
    pnbpType?: string;
    currencyCode?: string;
    total?: number;
    billings?: SimponiBilling[];
    paymentDetails?: PaymentDetail[];
}
