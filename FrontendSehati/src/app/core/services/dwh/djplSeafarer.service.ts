import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplSeafarer } from '@app/core/models/gen/djplSeafarer';


@Injectable({ providedIn: 'root' })
export class DjplSeafarerService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplSeafarer[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSeafarer[]>('GET', urlJoin(this.serverUrl, `seafarer`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<DjplSeafarer> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSeafarer>('GET', urlJoin(this.serverUrl, `seafarer`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `seafarer`, `count`), request);
    }
    
    public getByCertificateCodeAsync(code: string, query?: Query): Observable<DjplSeafarer> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSeafarer>('GET', urlJoin(this.serverUrl, `seafarer`, `certificate`, `code`, `${code.toString()}`), request);
    }
    
    public getByCertificateNumberAsync(certificateNumber: string, query?: Query): Observable<DjplSeafarer> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSeafarer>('GET', urlJoin(this.serverUrl, `seafarer`, `certificate`, `number`, `${certificateNumber.toString()}`), request);
    }
    
}
