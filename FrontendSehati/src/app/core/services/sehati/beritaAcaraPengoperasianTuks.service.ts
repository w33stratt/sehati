import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { BeritaAcaraPengoperasianTuks } from '@app/core/models/gen/beritaAcaraPengoperasianTuks';
import { BeritaAcaraPengoperasianTuksNote } from '@app/core/models/gen/beritaAcaraPengoperasianTuksNote';
import { BeritaAcaraPengoperasianTuksChecklist } from '@app/core/models/gen/beritaAcaraPengoperasianTuksChecklist';
import { BeritaAcaraPengoperasianTuksTransaction } from '@app/core/models/gen/beritaAcaraPengoperasianTuksTransaction';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { AssignAuditDateDto } from '@app/core/models/gen/assignAuditDateDto';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPengoperasianTuksUpdateConclusionDto } from '@app/core/models/gen/beritaAcaraPengoperasianTuksUpdateConclusionDto';
import { Tuks } from '@app/core/models/gen/tuks';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class BeritaAcaraPengoperasianTuksService implements CrudServiceAsync<BeritaAcaraPengoperasianTuks, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: BeritaAcaraPengoperasianTuks): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: BeritaAcaraPengoperasianTuks): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: BeritaAcaraPengoperasianTuks): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<BeritaAcaraPengoperasianTuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTuks> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuks>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `count`), request);
    }
    
    public postAsync(model: BeritaAcaraPengoperasianTuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public putAsync(model: BeritaAcaraPengoperasianTuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public getAllFeasibleForPermitAsync(query?: Query): Observable<BeritaAcaraPengoperasianTuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `feasible-for-permit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTuksNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuksNote[]>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: BeritaAcaraPengoperasianTuksNote): Observable<BeritaAcaraPengoperasianTuksNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuksNote>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTuksChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuksChecklist[]>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: BeritaAcaraPengoperasianTuksChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTuksTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTuksTransaction>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPengoperasianTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPengoperasianTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `assign-audit-date`), request);
    }
    
    public getAllPortAuthorityVerificationTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPengoperasianTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPengoperasianTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `verification`), request);
    }
    
    public getAllPortAuthorityApprovalTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPengoperasianTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPengoperasianTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `approval`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `submit`), request);
    }
    
    public assignAuditDateAsync(id: number, model: AssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-audit-date`), request);
    }
    
    public updateAuditorPortAuthorityAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `auditor`), request);
    }
    
    public updateTestVesselPortAuthorityAsync(id: number, model: BeritaAcaraPengoperasianTuksUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `test-vessel`), request);
    }
    
    public updateConclusionPortAuthorityAsync(id: number, model: BeritaAcaraPengoperasianTuksUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `conclusion`), request);
    }
    
    public updateTuksPortAuthorityAsync(id: number, model: Tuks): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `tuks`), request);
    }
    
    public approveVerificationPortAuthorityAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-verification`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `approve`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `pengoperasian`, `berita-acara`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
}
