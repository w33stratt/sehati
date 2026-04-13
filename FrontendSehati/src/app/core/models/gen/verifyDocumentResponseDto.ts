import { VerifyDocumentDetailDto } from './verifyDocumentDetailDto';

export interface VerifyDocumentResponseDto { 
    name?: string;
    totalSignature?: number | null;
    notes?: string;
    details?: VerifyDocumentDetailDto[];
    summary?: string;
}
