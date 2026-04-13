import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Tuks } from '@app/core/models/gen/tuks';
import { ILayananDocument } from '@app/core/models/gen/iLayananDocument';
import { LayananType } from '@app/core/models/gen/layananType';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class TuksService implements CrudServiceAsync<Tuks, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: Tuks): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Tuks): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: Tuks): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Tuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tuks[]>('GET', urlJoin(this.serverUrl, `tuks`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<Tuks> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tuks>('GET', urlJoin(this.serverUrl, `tuks`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `count`), request);
    }
    
    public getPermitDocumentAsync(id: number, query?: Query): Observable<ILayananDocument> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<ILayananDocument>('GET', urlJoin(this.serverUrl, `tuks`, `${id.toString()}`, `permit-document`), request);
    }
    
    public getAllFeasibleAsync(layananType: LayananType, query?: Query): Observable<Tuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `feasible`, `layanan`, `${layananType.toString()}`), request);
    }
    
    public getByTokenAsync(token: string, query?: Query): Observable<Tuks> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Tuks>('GET', urlJoin(this.serverUrl, `tuks`, `token`, `${token.toString()}`), request);
    }
    
    public postAsync(model: Tuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tuks`, ``), request);
    }
    
    public putAsync(model: Tuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tuks`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tuks`, `${id.toString()}`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tuks`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
}
