

export interface VerifyDocumentSignerInfoDto { 
    issuerDn?: string;
    signerName?: string;
    signerCertificateValidity?: string;
    signerDn?: string;
    certificateUserCertified?: boolean | null;
}
