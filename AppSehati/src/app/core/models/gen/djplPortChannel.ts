

export interface DjplPortChannel { 
    id?: string;
    name?: string;
    portId?: string;
    length?: number | null;
    width?: number | null;
    area?: number | null;
    minimumDepth?: number | null;
    maximumDepth?: number | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
