import { Query } from '../models/query';
import { Observable } from 'rxjs';

export interface CrudServiceAsync<TModel, TId> {
    getAllAsync(query?: Query, progressListener?: any): Observable<Array<TModel>>;
    countAsync(query?: Query, progressListener?: any): Observable<number>;
    getAsync(id: TId, progressListener?: any): Observable<TModel>;
    createOrUpdateAsync?(model: TModel, progressListener?: any): Observable<TId>;
    createAsync?(model: TModel, progressListener?: any): Observable<TId>;
    updateAsync?(model: TModel, progressListener?: any): Observable<TId>;
    deleteAsync?(id: TId, progressListener?: any): Observable<TId>;
}
