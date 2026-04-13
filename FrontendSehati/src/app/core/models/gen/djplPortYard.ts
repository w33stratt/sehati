

export interface DjplPortYard { 
    id?: string;
    name?: string;
    portId?: string;
    terminalId?: string;
    length?: number | null;
    width?: number | null;
    area?: number | null;
    type?: string;
    floor?: string;
    construction?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
