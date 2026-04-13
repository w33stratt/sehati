

export interface DjplSbnp { 
    id?: string;
    dsiNumber?: string;
    name?: string;
    category?: string;
    type?: string;
    isDjpl?: boolean;
    owner?: string;
    longitude?: number | null;
    latitude?: number | null;
    portCode?: string;
    portName?: string;
    navigationDistrictCode?: string;
    navigationDistrictName?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
