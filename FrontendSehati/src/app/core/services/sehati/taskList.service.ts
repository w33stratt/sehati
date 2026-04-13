import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { TaskSearchResponseCompactDto } from '@app/core/models/gen/taskSearchResponseCompactDto';
import { TaskCountDto } from '@app/core/models/gen/taskCountDto';


@Injectable({ providedIn: 'root' })
export class TaskListService  {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    
    public getAllAsync(query?: Query): Observable<TaskSearchResponseCompactDto[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TaskSearchResponseCompactDto[]>('GET', urlJoin(this.serverUrl, `task-list`, ``), request);
    }
    
    public getAllTaskQuantityAsync(query?: Query): Observable<TaskCountDto[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<TaskCountDto[]>('GET', urlJoin(this.serverUrl, `task-list`, `quantity`), request);
    }
    
}
