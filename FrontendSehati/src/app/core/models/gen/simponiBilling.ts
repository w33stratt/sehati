import { Payment } from './payment';
import { BaseEntity } from './baseEntity';

export interface SimponiBilling extends BaseEntity<number> { 
    code?: string;
    echelonCode?: string;
    satkerCode?: string;
    invoiceNumber?: string;
    date?: Date;
    expiredDate?: Date;
    paidDate?: Date | null;
    trxId?: string;
    trxDate?: Date | null;
    statusCode?: string;
    statusMessage?: string;
    ntb?: string;
    ntpn?: string;
    bankPerception?: string;
    paymentChannel?: string;
    bookDate?: Date | null;
    isManual?: boolean;
    jobCancellationDate?: Date | null;
    payment?: Payment;
    fkPaymentId?: number | null;
}
