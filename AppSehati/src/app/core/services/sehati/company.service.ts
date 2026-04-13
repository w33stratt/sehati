import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Company } from '@app/core/models/gen/company';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class CompanyService implements CrudServiceAsync<Company, string> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: Company): Observable<string> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Company): Observable<string> {
        return this.postAsync(model);
    }

    public updateAsync(model: Company): Observable<string> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Company[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Company[]>('GET', urlJoin(this.serverUrl, `company`, ``), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `company`, `count`), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<Company> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Company>('GET', urlJoin(this.serverUrl, `company`, `${id.toString()}`), request);
    }
    
    public postAsync(model: Company): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('POST', urlJoin(this.serverUrl, `company`, ``), request);
    }
    
    public putAsync(model: Company): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('PUT', urlJoin(this.serverUrl, `company`, ``), request);
    }
    
    public getAllCompactAsync(query?: Query): Observable<Company[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Company[]>('GET', urlJoin(this.serverUrl, `company`, `compact`), request);
    }
    
    public syncAsync(id: string, query?: Query): Observable<string> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<string>('GET', urlJoin(this.serverUrl, `company`, `${id.toString()}`, `sync`), request);
    }
    
    public deleteAsync(id: string): Observable<string> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<string>('DELETE', urlJoin(this.serverUrl, `company`, `${id.toString()}`), request);
    }
    
}
