import { InvoiceDetailDto } from './invoiceDetailDto';

export interface GenerateInvoiceDto { 
    billingCode?: string;
    billingDate?: Date;
    billingExpiredDate?: Date;
    invoiceNumber?: string;
    companyName?: string;
    companyAddress?: string;
    satkerName?: string;
    total?: number;
    officerName?: string;
    officerNip?: string;
    treasurerName?: string;
    treasurerNip?: string;
    invoiceDetails?: InvoiceDetailDto[];
}

export interface InvoiceDetailDto { 
    tariffDescription?: string;
    tatiff?: number;
    exchangeRate?: number;
    unit?: string;
    volume?: number;
    etmalKunjunganLain?: number;
}
