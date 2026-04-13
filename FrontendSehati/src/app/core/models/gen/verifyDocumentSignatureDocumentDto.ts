

export interface VerifyDocumentSignatureDocumentDto { 
    signedUsingTsa?: boolean | null;
    reason?: any;
    documentIntegrity?: boolean | null;
    signatureValue?: any;
    signedIn?: string;
    location?: any;
    hashValue?: any;
}
