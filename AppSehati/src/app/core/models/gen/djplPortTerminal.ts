

export interface DjplPortTerminal { 
    id?: string;
    code?: string;
    name?: string;
    portId?: string;
    type?: string;
    length?: number | null;
    width?: number | null;
    area?: number | null;
    poolDepth?: number | null;
    poolArea?: number | null;
    floor?: string;
    construction?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
