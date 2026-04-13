import { EblankoCategory } from "@app/core/models/gen/eblankoCategory";
import { Payment } from "@app/core/models/gen/payment";
import { PaymentDetail } from "@app/core/models/gen/paymentDetail";

export const getTariffCodeByEblankoCategory = (eblankoCategory: EblankoCategory): string => {
    switch (eblankoCategory) {
        case EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal: return '000466';
        case EblankoCategory.Global: return '000773';
        case EblankoCategory.JasaKonsesi: return '001290';
        default: return '';
    }
}

export const generatePaymentFromPaymentDetails = (paymentDetails: PaymentDetail[]): Payment => {
    const paymentObj: Payment = {
        pnbpType: 'F',
        currencyCode: '1',
        date: new Date(),
        total: paymentDetails.reduce((acc, curr) => acc + curr.total, 0),
        paymentDetails: paymentDetails,
    }

    return paymentObj;
}