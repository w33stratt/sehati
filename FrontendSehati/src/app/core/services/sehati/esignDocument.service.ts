import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { EsignDocument } from '@app/core/models/gen/esignDocument';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { SignDocumentDto } from '@app/core/models/gen/signDocumentDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class EsignDocumentService implements CrudServiceAsync<EsignDocument, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: EsignDocument): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: EsignDocument): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: EsignDocument): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<EsignDocument[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<EsignDocument[]>('GET', urlJoin(this.serverUrl, `document`, `esign`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<EsignDocument> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<EsignDocument>('GET', urlJoin(this.serverUrl, `document`, `esign`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `document`, `esign`, `count`), request);
    }
    
    public postAsync(model: EsignDocument): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `document`, `esign`, ``), request);
    }
    
    public putAsync(model: EsignDocument): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `document`, `esign`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `document`, `esign`, `${id.toString()}`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `document`, `esign`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `document`, `esign`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public signAsync(model: SignDocumentDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `document`, `esign`, `sign`), request);
    }
    
}
