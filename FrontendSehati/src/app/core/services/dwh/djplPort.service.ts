import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplPort } from '@app/core/models/gen/djplPort';
import { DjplPortPopupDto } from '@app/core/models/gen/djplPortPopupDto';


@Injectable({ providedIn: 'root' })
export class DjplPortService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplPort[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplPort[]>('GET', urlJoin(this.serverUrl, `port`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<DjplPort> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplPort>('GET', urlJoin(this.serverUrl, `port`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `port`, `count`), request);
    }
    
    public getForPopupAsync(id: string, query?: Query): Observable<DjplPortPopupDto> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplPortPopupDto>('GET', urlJoin(this.serverUrl, `port`, `${id.toString()}`, `popup`), request);
    }
    
}
