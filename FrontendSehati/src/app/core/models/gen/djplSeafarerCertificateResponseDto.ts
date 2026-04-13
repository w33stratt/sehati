import { DjplSeafarerCertificateResponseDataDto } from './djplSeafarerCertificateResponseDataDto';

export interface DjplSeafarerCertificateResponseDto { 
    code?: number;
    message?: string;
    data?: DjplSeafarerCertificateResponseDataDto;
}import { DjplSeafarerCertificateResponseCertificateDto } from './djplSeafarerCertificateResponseCertificateDto';

export interface DjplSeafarerCertificateResponseDataDto { 
    name?: string;
    birthPlace?: string;
    birthDate?: string;
    photoUrl?: string;
    gender?: string;
    code?: string;
    nationality?: string;
    isSuspended?: boolean;
    isBlacklist?: boolean;
    certificates?: DjplSeafarerCertificateResponseCertificateDto[];
}

export interface DjplSeafarerCertificateResponseCertificateDto { 
    name?: string;
    number?: string;
    issuer?: string;
    issuedDate?: string;
    issuedPlace?: string;
    expiredDate?: string;
}
