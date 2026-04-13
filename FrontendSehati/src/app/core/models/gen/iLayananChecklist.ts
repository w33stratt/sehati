

export interface ILayananChecklist<TEntity, TEntityId> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: TEntity;
    fkEntityId?: TEntityId;
}
