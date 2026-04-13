import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplNavigationDistrictArea } from '@app/core/models/gen/djplNavigationDistrictArea';


@Injectable({ providedIn: 'root' })
export class DjplNavigationDistrictAreaService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplNavigationDistrictArea[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplNavigationDistrictArea[]>('GET', urlJoin(this.serverUrl, `navigation-district-area`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<DjplNavigationDistrictArea> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplNavigationDistrictArea>('GET', urlJoin(this.serverUrl, `navigation-district-area`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `navigation-district-area`, `count`), request);
    }
    
}
