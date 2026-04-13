import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';



@Injectable({ providedIn: 'root' })
export class SupersetService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServicePortalUrl();
    }
    
    
    public getGuestTokenAsync(dashboardId: string, query?: Query): Observable<string> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<string>('GET', urlJoin(this.serverUrl, `superset`, `token`, `dashboard`, `${dashboardId.toString()}`), request);
    }
    
}
