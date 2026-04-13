import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { LayananCode } from '@app/core/models/gen/layananCode';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class LayananCodeService implements CrudServiceAsync<LayananCode, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: LayananCode): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: LayananCode): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: LayananCode): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<LayananCode[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<LayananCode[]>('GET', urlJoin(this.serverUrl, `layanan-code`, ``), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `layanan-code`, `count`), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<LayananCode> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<LayananCode>('GET', urlJoin(this.serverUrl, `layanan-code`, `${id.toString()}`), request);
    }
    
    public postAsync(model: LayananCode): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `layanan-code`, ``), request);
    }
    
    public putAsync(model: LayananCode): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `layanan-code`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `layanan-code`, `${id.toString()}`), request);
    }
    
}
