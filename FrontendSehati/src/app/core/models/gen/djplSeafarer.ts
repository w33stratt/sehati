

export interface DjplSeafarer { 
    id?: string;
    code?: string;
    name?: string;
    birthDate?: Date | null;
    birthPlace?: string;
    nik?: string;
    lastCertificateNumber?: string;
    lastCertificateName?: string;
    lastCertificateSubName?: string;
    lastCertificateDate?: Date | null;
    lastCertificateEndDate?: Date | null;
    isActive?: boolean | null;
    lastContractNumber?: string;
    lastPosition?: string;
    lastSailingDate?: Date | null;
    lastVesselSailingName?: string;
    lastVesselSailingId?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
