

export interface ILayananNote<TEntity, TEntityId, TStatus> { 
    note?: string;
    author?: string;
    status?: TStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: TEntity;
    fkEntityId?: TEntityId;
}
