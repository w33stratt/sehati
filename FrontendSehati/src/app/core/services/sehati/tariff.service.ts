import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Tariff } from '@app/core/models/gen/tariff';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class TariffService implements CrudServiceAsync<Tariff, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: Tariff): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Tariff): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: Tariff): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Tariff[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tariff[]>('GET', urlJoin(this.serverUrl, `tariff`, ``), request);
    }
    
    public getByPath(path: string, query?: Query): Observable<Tariff[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tariff[]>('GET', urlJoin(this.serverUrl, `tariff`, `path`, `${path.toString()}`), request);
    }
    
    public getByCode(code: string, query?: Query): Observable<Tariff> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tariff>('GET', urlJoin(this.serverUrl, `tariff`, `code`, `${code.toString()}`), request);
    }
    
    public getChild(query?: Query): Observable<Tariff[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tariff[]>('GET', urlJoin(this.serverUrl, `tariff`, `child`), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<Tariff> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tariff>('GET', urlJoin(this.serverUrl, `tariff`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tariff`, `count`), request);
    }
    
    public postAsync(model: Tariff): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tariff`, ``), request);
    }
    
    public putAsync(model: Tariff): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tariff`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tariff`, `${id.toString()}`), request);
    }
    
}
