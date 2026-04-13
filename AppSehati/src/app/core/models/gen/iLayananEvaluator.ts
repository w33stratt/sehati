import { SehatiUser } from './sehatiUser';

export interface ILayananEvaluator<TEntity, TEntityId> { 
    id?: number;
    isLeader?: boolean;
    isDone?: boolean;
    entity?: TEntity;
    fkEntityId?: TEntityId;
    evaluator?: SehatiUser;
    fkEvaluatorId?: string;
}
