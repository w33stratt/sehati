

export interface ILayananEsignLog<TEntity, TEntityId> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: TEntity;
    fkEntityId?: TEntityId;
}
