import { SimponiBilling } from './simponiBilling';

export interface ILayananBilling<TEntity, TEntityId> { 
    entity?: TEntity;
    fkEntityId?: TEntityId;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
