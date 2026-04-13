

export interface DjplPortAnchorage { 
    id?: string;
    name?: string;
    portId?: string;
    length?: number | null;
    width?: number | null;
    area?: number | null;
    minimumDepth?: number | null;
    maximumDepth?: number | null;
    usage?: string;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
