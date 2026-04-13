import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplSbnp } from '@app/core/models/gen/djplSbnp';


@Injectable({ providedIn: 'root' })
export class DjplSbnpService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplSbnp[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSbnp[]>('GET', urlJoin(this.serverUrl, `sbnp`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<DjplSbnp> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSbnp>('GET', urlJoin(this.serverUrl, `sbnp`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `sbnp`, `count`), request);
    }
    
}
