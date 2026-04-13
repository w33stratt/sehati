import { LayananType } from './layananType';
import { SimponiBilling } from './simponiBilling';
import { Payment } from './payment';
import { Company } from './company';
import { Employee } from './employee';

export interface ReportReceiptDto { 
    layananType?: LayananType;
    billing?: SimponiBilling;
    payment?: Payment;
    company?: Company;
    treasurer?: Employee;
}
