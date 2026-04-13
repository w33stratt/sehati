

export interface ILayananTransaction<TEntity, TEntityId, TStatus> { 
    status?: TStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: TEntity;
    fkEntityId?: TEntityId;
}
