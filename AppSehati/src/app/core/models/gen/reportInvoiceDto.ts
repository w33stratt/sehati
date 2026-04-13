import { LayananType } from './layananType';
import { Company } from './company';
import { Payment } from './payment';
import { SimponiBilling } from './simponiBilling';
import { SatuanKerja } from './satuanKerja';
import { Employee } from './employee';

export interface ReportInvoiceDto { 
    layananType?: LayananType;
    company?: Company;
    payment?: Payment;
    billing?: SimponiBilling;
    satuanKerja?: SatuanKerja;
    officer?: Employee;
    treasurer?: Employee;
}
