

export interface DjplTersusTuks { 
    id?: string;
    code?: string;
    type?: string;
    name?: string;
    companyName?: string;
    businessField?: string;
    businessCategory?: string;
    satker?: string;
    regionCode?: string;
    administrativeLevel1Name?: string;
    administrativeLevel2Name?: string;
    portCode?: string;
    permitNumber?: string;
    permitDate?: Date | null;
    permitExpireDate?: Date | null;
    isActive?: boolean | null;
    longitude?: number | null;
    latitude?: number | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
