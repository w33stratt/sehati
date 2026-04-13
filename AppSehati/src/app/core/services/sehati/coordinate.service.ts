import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Tersus } from '@app/core/models/gen/tersus';
import { TersusDock } from '@app/core/models/gen/tersusDock';
import { TersusLandWorkArea } from '@app/core/models/gen/tersusLandWorkArea';
import { TersusWaterWorkArea } from '@app/core/models/gen/tersusWaterWorkArea';
import { TersusPortInterestArea } from '@app/core/models/gen/tersusPortInterestArea';
import { TersusBreakWaterCoordinate } from '@app/core/models/gen/tersusBreakWaterCoordinate';


@Injectable({ providedIn: 'root' })
export class CoordinateService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    
    public getAllCoordinatesByTersusAsync(tersusId: number, query?: Query): Observable<Tersus> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tersus>('GET', urlJoin(this.serverUrl, `coordinate`, `tersus`, `${tersusId.toString()}`), request);
    }
    
    public getAllDocksByTersusAsync(tersusId: number, query?: Query): Observable<TersusDock[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TersusDock[]>('GET', urlJoin(this.serverUrl, `coordinate`, `tersus`, `${tersusId.toString()}`, `dock`), request);
    }
    
    public getAllLandWorkAreasByTersusAsync(tersusId: number, query?: Query): Observable<TersusLandWorkArea[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TersusLandWorkArea[]>('GET', urlJoin(this.serverUrl, `coordinate`, `tersus`, `${tersusId.toString()}`, `land-work-area`), request);
    }
    
    public getAllWaterWorkAreasByTersusAsync(tersusId: number, query?: Query): Observable<TersusWaterWorkArea[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TersusWaterWorkArea[]>('GET', urlJoin(this.serverUrl, `coordinate`, `tersus`, `${tersusId.toString()}`, `water-work-area`), request);
    }
    
    public getAllPortInterestAreasByTersusAsync(tersusId: number, query?: Query): Observable<TersusPortInterestArea[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TersusPortInterestArea[]>('GET', urlJoin(this.serverUrl, `coordinate`, `tersus`, `${tersusId.toString()}`, `port-interest-area`), request);
    }
    
    public getAllBreakWaterCoordinatesByTersusAsync(tersusId: number, query?: Query): Observable<TersusBreakWaterCoordinate[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TersusBreakWaterCoordinate[]>('GET', urlJoin(this.serverUrl, `coordinate`, `tersus`, `${tersusId.toString()}`, `break-water-coordinate`), request);
    }
    
}
