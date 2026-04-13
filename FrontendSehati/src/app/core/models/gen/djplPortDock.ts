

export interface DjplPortDock { 
    id?: number;
    name?: string;
    portId?: string;
    terminalId?: string;
    length?: number | null;
    width?: number | null;
    area?: number | null;
    depth?: number | null;
    floor?: string;
    construction?: string;
    maximumVesselDwt?: number | null;
    maximumVesselLoa?: number | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
    isNiaga?: boolean | null;
}
