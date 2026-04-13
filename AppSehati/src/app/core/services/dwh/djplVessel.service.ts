import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplVessel } from '@app/core/models/gen/djplVessel';


@Injectable({ providedIn: 'root' })
export class DjplVesselService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplVessel[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplVessel[]>('GET', urlJoin(this.serverUrl, `vessel`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<DjplVessel> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplVessel>('GET', urlJoin(this.serverUrl, `vessel`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `vessel`, `count`), request);
    }
    
    public getByNameAsync(name: string, query?: Query): Observable<DjplVessel> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplVessel>('GET', urlJoin(this.serverUrl, `vessel`, `name`, `${name.toString()}`), request);
    }
    
}
