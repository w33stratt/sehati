import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Tutorial } from '@app/core/models/gen/tutorial';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class TutorialService implements CrudServiceAsync<Tutorial, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServicePortalUrl();
    }
    
    public createOrUpdateAsync(model: Tutorial): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Tutorial): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: Tutorial): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Tutorial[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tutorial[]>('GET', urlJoin(this.serverUrl, `tutorial`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<Tutorial> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tutorial>('GET', urlJoin(this.serverUrl, `tutorial`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tutorial`, `count`), request);
    }
    
    public getAllPublishedAsync(query?: Query): Observable<Tutorial[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tutorial[]>('GET', urlJoin(this.serverUrl, `tutorial`, `published`), request);
    }
    
    public countPublishedAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tutorial`, `published`, `count`), request);
    }
    
    public getPublishedByIdAsync(id: number, query?: Query): Observable<Tutorial> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tutorial>('GET', urlJoin(this.serverUrl, `tutorial`, `${id.toString()}`, `published`), request);
    }
    
    public postAsync(model: Tutorial): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tutorial`, ``), request);
    }
    
    public putAsync(model: Tutorial): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tutorial`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tutorial`, `${id.toString()}`), request);
    }
    
    public upload(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tutorial`, `upload`), request);
    }
    
    public download(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tutorial`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
}
