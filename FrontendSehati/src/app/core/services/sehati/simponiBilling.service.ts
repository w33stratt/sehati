import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { KemenhubSimponiBillingStatusResponseDto } from '@app/core/models/gen/kemenhubSimponiBillingStatusResponseDto';
import { CheckBillingStatusJobDto } from '@app/core/models/gen/checkBillingStatusJobDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class SimponiBillingService implements CrudServiceAsync<SimponiBilling, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: SimponiBilling): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: SimponiBilling): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: SimponiBilling): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<SimponiBilling[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling[]>('GET', urlJoin(this.serverUrl, `simponi-billing`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `simponi-billing`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `simponi-billing`, `count`), request);
    }
    
    public postAsync(model: SimponiBilling): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `simponi-billing`, ``), request);
    }
    
    public putAsync(model: SimponiBilling): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `simponi-billing`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `simponi-billing`, `${id.toString()}`), request);
    }
    
    public getByCode(code: string, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `simponi-billing`, `code`, `${code.toString()}`), request);
    }
    
    public getBillingStatusAsync(simponiBillingCode: string, query?: Query): Observable<KemenhubSimponiBillingStatusResponseDto> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<KemenhubSimponiBillingStatusResponseDto>('GET', urlJoin(this.serverUrl, `simponi-billing`, `status`, `${simponiBillingCode.toString()}`), request);
    }
    
    public checkBillingStatusAsync(model: CheckBillingStatusJobDto): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('POST', urlJoin(this.serverUrl, `simponi-billing`, `check`), request);
    }
    
}
