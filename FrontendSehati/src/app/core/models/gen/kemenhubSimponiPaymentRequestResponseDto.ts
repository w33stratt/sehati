import { KemenhubSimponiPaymentRequestResponseDataDto } from './kemenhubSimponiPaymentRequestResponseDataDto';

export interface KemenhubSimponiPaymentRequestResponseDto { 
    code?: string;
    message?: string;
    simponiData?: KemenhubSimponiPaymentRequestResponseDataDto;
}
