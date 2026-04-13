

export interface DjplSeafarerMedicalCertificate { 
    id?: number;
    seafarerCode?: number | null;
    seafarerName?: string;
    doctorRegNumber?: string;
    doctorName?: string;
    medicalRecordId?: number | null;
    number?: string;
    serialNumber?: string;
    seafarerPosition?: string;
    purposeDescription?: string;
    examinationDate?: Date | null;
    expiredDate?: Date | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
