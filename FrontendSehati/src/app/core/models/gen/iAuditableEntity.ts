

export interface IAuditableEntity { 
    createdAt?: Date | null;
    updatedAt?: Date | null;
    createdBy?: string;
    updatedBy?: string;
}
