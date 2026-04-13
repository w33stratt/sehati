import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { UserDto } from '@app/core/models/gen/userDto';


@Injectable({ providedIn: 'root' })
export class SehatiUserService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<UserDto[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<UserDto[]>('GET', urlJoin(this.serverUrl, `user`, ``), request);
    }
    
    public getAsync(id: string, query?: Query): Observable<UserDto> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<UserDto>('GET', urlJoin(this.serverUrl, `user`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `user`, `count`), request);
    }
    
    public createOrUpdateAsync(model: UserDto): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('POST', urlJoin(this.serverUrl, `user`, `save`), request);
    }
    
    public createAsync(model: UserDto): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('POST', urlJoin(this.serverUrl, `user`, ``), request);
    }
    
    public updateAsync(model: UserDto): Observable<string> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<string>('PUT', urlJoin(this.serverUrl, `user`, ``), request);
    }
    
    public enableUserAsync(id: string, query?: Query): Observable<string> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<string>('GET', urlJoin(this.serverUrl, `user`, `${id.toString()}`, `enable`), request);
    }
    
    public disableUserAsync(id: string, query?: Query): Observable<string> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<string>('GET', urlJoin(this.serverUrl, `user`, `${id.toString()}`, `disable`), request);
    }
    
}
