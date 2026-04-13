import { Payment } from './payment';

export interface IHasPayment { 
    payment?: Payment;
    fkPaymentId?: number | null;
}
