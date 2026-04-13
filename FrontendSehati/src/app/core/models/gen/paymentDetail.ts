import { Payment } from './payment';
import { Tariff } from './tariff';
import { BaseEntity } from './baseEntity';

export interface PaymentDetail extends BaseEntity<number> { 
    volume?: number;
    total?: number;
    exchangeRate?: number | null;
    unit?: string;
    basicRate?: number | null;
    payment?: Payment;
    fkPaymentId?: number;
    tariff?: Tariff;
    fkTariffId?: number;
}
