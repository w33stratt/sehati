

export interface DjplSatuanKerja { 
    id?: string;
    code?: string;
    name?: string;
    upt?: string;
    category?: string;
    classification?: string;
    type?: string;
    regionId?: string;
    administrativeAreaLevel1Name?: string;
    address?: string;
    longitude?: number | null;
    latitude?: number | null;
    version?: string;
    isActive?: boolean | null;
    history?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
