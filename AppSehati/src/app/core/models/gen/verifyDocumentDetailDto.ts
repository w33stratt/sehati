import { VerifyDocumentTsaInfoDto } from './verifyDocumentTsaInfoDto';
import { VerifyDocumentSignerInfoDto } from './verifyDocumentSignerInfoDto';
import { VerifyDocumentSignatureDocumentDto } from './verifyDocumentSignatureDocumentDto';

export interface VerifyDocumentDetailDto { 
    tsaInfo?: VerifyDocumentTsaInfoDto;
    signatureField?: string;
    signerInfo?: VerifyDocumentSignerInfoDto;
    signatureDocument?: VerifyDocumentSignatureDocumentDto;
}
