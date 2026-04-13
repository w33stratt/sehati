import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Terminal } from '@app/core/models/gen/terminal';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class TerminalService implements CrudServiceAsync<Terminal, string> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: Terminal): Observable<string> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Terminal): Observable<string> {
        return this.postAsync(model);
    }

    public updateAsync(model: Terminal): Observable<string> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Terminal[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Terminal[]>('GET', urlJoin(this.serverUrl, `terminal`, ``), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `terminal`, `count`), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<Terminal> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Terminal>('GET', urlJoin(this.serverUrl, `terminal`, `${id.toString()}`), request);
    }
    
    public postAsync(model: Terminal): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('POST', urlJoin(this.serverUrl, `terminal`, ``), request);
    }
    
    public putAsync(model: Terminal): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('PUT', urlJoin(this.serverUrl, `terminal`, ``), request);
    }
    
    public deleteAsync(id: string): Observable<string> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<string>('DELETE', urlJoin(this.serverUrl, `terminal`, `${id.toString()}`), request);
    }
    
}
