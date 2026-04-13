import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { PassengerVesselVoyage } from '@app/core/models/gen/passengerVesselVoyage';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class PassengerVesselVoyageService implements CrudServiceAsync<PassengerVesselVoyage, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: PassengerVesselVoyage): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: PassengerVesselVoyage): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: PassengerVesselVoyage): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<PassengerVesselVoyage[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PassengerVesselVoyage[]>('GET', urlJoin(this.serverUrl, `passenger-vessel-voyage`, ``), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `passenger-vessel-voyage`, `count`), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<PassengerVesselVoyage> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PassengerVesselVoyage>('GET', urlJoin(this.serverUrl, `passenger-vessel-voyage`, `${id.toString()}`), request);
    }
    
    public postAsync(model: PassengerVesselVoyage): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `passenger-vessel-voyage`, ``), request);
    }
    
    public putAsync(model: PassengerVesselVoyage): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `passenger-vessel-voyage`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `passenger-vessel-voyage`, `${id.toString()}`), request);
    }
    
    public import(model: PassengerVesselVoyage[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `passenger-vessel-voyage`, `import`), request);
    }
    
}
