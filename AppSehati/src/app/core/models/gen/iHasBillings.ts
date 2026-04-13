

export interface IHasBillings<TEntity, TBillingEntity> { 
    billings?: TBillingEntity[];
}

export interface IHasBillings<TEntity, TEntityId, TBillingEntity, TBillingEntityId> { 
    billings?: TBillingEntity[];
}
