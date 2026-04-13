

export interface DjplPortShed { 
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
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
