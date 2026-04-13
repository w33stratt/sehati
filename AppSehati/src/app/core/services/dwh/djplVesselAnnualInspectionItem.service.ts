import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplVesselAnnualInspectionItem } from '@app/core/models/gen/djplVesselAnnualInspectionItem';


@Injectable({ providedIn: 'root' })
export class DjplVesselAnnualInspectionItemService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplVesselAnnualInspectionItem[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplVesselAnnualInspectionItem[]>('GET', urlJoin(this.serverUrl, `vessel-annual-inspection-item`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<DjplVesselAnnualInspectionItem> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplVesselAnnualInspectionItem>('GET', urlJoin(this.serverUrl, `vessel-annual-inspection-item`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `vessel-annual-inspection-item`, `count`), request);
    }
    
}
