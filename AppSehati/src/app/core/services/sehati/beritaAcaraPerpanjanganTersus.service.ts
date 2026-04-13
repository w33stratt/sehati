import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { BeritaAcaraPerpanjanganTersus } from '@app/core/models/gen/beritaAcaraPerpanjanganTersus';
import { BeritaAcaraPerpanjanganTersusNote } from '@app/core/models/gen/beritaAcaraPerpanjanganTersusNote';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { AssignAuditDateDto } from '@app/core/models/gen/assignAuditDateDto';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { UpdateConclusionBeritaAcaraPerpanjanganDto } from '@app/core/models/gen/updateConclusionBeritaAcaraPerpanjanganDto';
import { Tersus } from '@app/core/models/gen/tersus';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class BeritaAcaraPerpanjanganTersusService implements CrudServiceAsync<BeritaAcaraPerpanjanganTersus, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: BeritaAcaraPerpanjanganTersus): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: BeritaAcaraPerpanjanganTersus): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: BeritaAcaraPerpanjanganTersus): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<BeritaAcaraPerpanjanganTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganTersus> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganTersus>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `count`), request);
    }
    
    public postAsync(model: BeritaAcaraPerpanjanganTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, ``), request);
    }
    
    public putAsync(model: BeritaAcaraPerpanjanganTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public getAllFeasibleForPermitAsync(query?: Query): Observable<BeritaAcaraPerpanjanganTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `feasible-for-permit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganTersusNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganTersusNote[]>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: BeritaAcaraPerpanjanganTersusNote): Observable<BeritaAcaraPerpanjanganTersusNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganTersusNote>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `preview`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `task`, `port-authority`, `assign-audit-date`), request);
    }
    
    public getAllPortAuthorityVerificationTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `task`, `port-authority`, `verification`), request);
    }
    
    public getAllPortAuthorityApprovalTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `task`, `port-authority`, `approval`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `submit`), request);
    }
    
    public assignAuditDateAsync(id: number, model: AssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-audit-date`), request);
    }
    
    public updateAuditorPortAuthorityAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `port-authority`, `auditor`), request);
    }
    
    public updateConclusionPortAuthorityAsync(id: number, model: UpdateConclusionBeritaAcaraPerpanjanganDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `port-authority`, `conclusion`), request);
    }
    
    public updateTersusPortAuthorityAsync(id: number, model: Tersus): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `port-authority`, `tersus`), request);
    }
    
    public approveVerificationPortAuthorityAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-verification`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `approve`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public sendEmailBeritaAcaraAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `perpanjangan`, `berita-acara`, `${id.toString()}`, `send-email`), request);
    }
    
}
