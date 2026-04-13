

export interface BaseEntity<TId> { 
    id?: TId;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    createdBy?: string;
    updatedBy?: string;
}
