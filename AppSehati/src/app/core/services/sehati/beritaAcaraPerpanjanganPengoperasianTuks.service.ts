import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { BeritaAcaraPerpanjanganPengoperasianTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuks';
import { BeritaAcaraPerpanjanganPengoperasianTuksNote } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksNote';
import { BeritaAcaraPerpanjanganPengoperasianTuksChecklist } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksChecklist';
import { BeritaAcaraPerpanjanganPengoperasianTuksTransaction } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksTransaction';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { AssignAuditDateDto } from '@app/core/models/gen/assignAuditDateDto';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPerpanjanganPengoperasianTuksUpdateConclusionDto } from '@app/core/models/gen/beritaAcaraPerpanjanganPengoperasianTuksUpdateConclusionDto';
import { Tuks } from '@app/core/models/gen/tuks';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class BeritaAcaraPerpanjanganPengoperasianTuksService implements CrudServiceAsync<BeritaAcaraPerpanjanganPengoperasianTuks, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: BeritaAcaraPerpanjanganPengoperasianTuks): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: BeritaAcaraPerpanjanganPengoperasianTuks): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: BeritaAcaraPerpanjanganPengoperasianTuks): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<BeritaAcaraPerpanjanganPengoperasianTuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPengoperasianTuks> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuks>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `count`), request);
    }
    
    public postAsync(model: BeritaAcaraPerpanjanganPengoperasianTuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public putAsync(model: BeritaAcaraPerpanjanganPengoperasianTuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public getAllFeasibleForPermitAsync(query?: Query): Observable<BeritaAcaraPerpanjanganPengoperasianTuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `feasible-for-permit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPengoperasianTuksNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuksNote[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: BeritaAcaraPerpanjanganPengoperasianTuksNote): Observable<BeritaAcaraPerpanjanganPengoperasianTuksNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuksNote>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPengoperasianTuksChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuksChecklist[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: BeritaAcaraPerpanjanganPengoperasianTuksChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPengoperasianTuksTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPengoperasianTuksTransaction>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `assign-audit-date`), request);
    }
    
    public getAllPortAuthorityVerificationTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `verification`), request);
    }
    
    public getAllPortAuthorityApprovalTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `approval`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `submit`), request);
    }
    
    public assignAuditDateAsync(id: number, model: AssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-audit-date`), request);
    }
    
    public updateAuditorPortAuthorityAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `auditor`), request);
    }
    
    public updateConclusionPortAuthorityAsync(id: number, model: BeritaAcaraPerpanjanganPengoperasianTuksUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `conclusion`), request);
    }
    
    public updateTuksPortAuthorityAsync(id: number, model: Tuks): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `tuks`), request);
    }
    
    public approveVerificationPortAuthorityAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-verification`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `approve`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pengoperasian`, `berita-acara`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
}
