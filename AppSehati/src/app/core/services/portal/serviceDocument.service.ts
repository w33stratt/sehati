import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { ServiceDocument } from '@app/core/models/gen/serviceDocument';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { VerifyDocumentResponseDto } from '@app/core/models/gen/verifyDocumentResponseDto';
import { VerifyDocumentRequestDto } from '@app/core/models/gen/verifyDocumentRequestDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class ServiceDocumentService implements CrudServiceAsync<ServiceDocument, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServicePortalUrl();
    }
    
    public createOrUpdateAsync(model: ServiceDocument): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: ServiceDocument): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: ServiceDocument): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<ServiceDocument[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<ServiceDocument[]>('GET', urlJoin(this.serverUrl, `service-document`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<ServiceDocument> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<ServiceDocument>('GET', urlJoin(this.serverUrl, `service-document`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `service-document`, `count`), request);
    }
    
    public postAsync(model: ServiceDocument): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `service-document`, ``), request);
    }
    
    public putAsync(model: ServiceDocument): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `service-document`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `service-document`, `${id.toString()}`), request);
    }
    
    public getAllPublishedAsync(query?: Query): Observable<ServiceDocument[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<ServiceDocument[]>('GET', urlJoin(this.serverUrl, `service-document`, `published`), request);
    }
    
    public getPublishedByIdAsync(id: number, query?: Query): Observable<ServiceDocument> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<ServiceDocument>('GET', urlJoin(this.serverUrl, `service-document`, `${id.toString()}`, `published`), request);
    }
    
    public upload(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `service-document`, `upload`), request);
    }
    
    public download(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `service-document`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public verifyAsync(model: FormData): Observable<VerifyDocumentResponseDto> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<VerifyDocumentResponseDto>('POST', urlJoin(this.serverUrl, `service-document`, `sign`, `verify`), request);
    }
    
}
