import { KemenhubSimponiPaymentRequestDetailDto } from './kemenhubSimponiPaymentRequestDetailDto';

export interface KemenhubSimponiPaymentRequestDto { 
    dateSent?: string;
    expiredDate?: string;
    kodeEselon1?: string;
    kodeSatker?: string;
    kodeKL?: string;
    jenisPNBP?: string;
    kodeMataUang?: string;
    totalNominalBilling?: number;
    namaWajibBayar?: string;
    npwpWajibBayar?: string;
    nikWajibBayar?: string;
    noInvoice?: string;
    paymentDetails?: KemenhubSimponiPaymentRequestDetailDto[];
}
