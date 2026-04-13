import { KemenhubSimponiBillingStatusRequestDataDto } from './kemenhubSimponiBillingStatusRequestDataDto';
import { KemenhubSimponiBillingStatusResponseDataDto } from './kemenhubSimponiBillingStatusResponseDataDto';

export interface KemenhubSimponiBillingStatusResponseDto { 
    requestData?: KemenhubSimponiBillingStatusRequestDataDto;
    responseCode?: string;
    responseMessage?: string;
    responseData?: KemenhubSimponiBillingStatusResponseDataDto;
}
