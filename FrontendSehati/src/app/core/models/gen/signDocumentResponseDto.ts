

export interface SignDocumentResponseDto { 
    base64File?: string;
    documentId?: string;
    message?: string;
    signingTime?: string;
    error?: string;
    statusCode?: number;
}
