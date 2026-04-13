import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplTersus } from '@app/core/models/gen/djplTersus';


@Injectable({ providedIn: 'root' })
export class DjplTersusService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<DjplTersus> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplTersus>('GET', urlJoin(this.serverUrl, `tersus`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `count`), request);
    }
    
}
