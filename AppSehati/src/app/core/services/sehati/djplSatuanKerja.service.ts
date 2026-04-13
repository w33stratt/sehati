import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplSatuanKerja } from '@app/core/models/gen/djplSatuanKerja';


@Injectable({ providedIn: 'root' })
export class DjplSatuanKerjaService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplSatuanKerja[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSatuanKerja[]>('GET', urlJoin(this.serverUrl, `satuan-kerja`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<DjplSatuanKerja> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSatuanKerja>('GET', urlJoin(this.serverUrl, `satuan-kerja`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `satuan-kerja`, `count`), request);
    }
    
}
