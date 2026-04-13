import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { DjplSeafarerMedicalCertificate } from '@app/core/models/gen/djplSeafarerMedicalCertificate';


@Injectable({ providedIn: 'root' })
export class DjplSeafarerMedicalCertificateService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceDwhUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<DjplSeafarerMedicalCertificate[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSeafarerMedicalCertificate[]>('GET', urlJoin(this.serverUrl, `seafarer-medical-certificate`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<DjplSeafarerMedicalCertificate> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<DjplSeafarerMedicalCertificate>('GET', urlJoin(this.serverUrl, `seafarer-medical-certificate`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `seafarer-medical-certificate`, `count`), request);
    }
    
}
