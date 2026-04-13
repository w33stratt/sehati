import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { BeritaAcaraPengoperasianTersus } from '@app/core/models/gen/beritaAcaraPengoperasianTersus';
import { BeritaAcaraPengoperasianTersusNote } from '@app/core/models/gen/beritaAcaraPengoperasianTersusNote';
import { BeritaAcaraPengoperasianTersusChecklist } from '@app/core/models/gen/beritaAcaraPengoperasianTersusChecklist';
import { BeritaAcaraPengoperasianTersusTransaction } from '@app/core/models/gen/beritaAcaraPengoperasianTersusTransaction';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { AssignAuditDateDto } from '@app/core/models/gen/assignAuditDateDto';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPengoperasianTersusUpdateConclusionDto } from '@app/core/models/gen/beritaAcaraPengoperasianTersusUpdateConclusionDto';
import { Tersus } from '@app/core/models/gen/tersus';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class BeritaAcaraPengoperasianTersusService implements CrudServiceAsync<BeritaAcaraPengoperasianTersus, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: BeritaAcaraPengoperasianTersus): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: BeritaAcaraPengoperasianTersus): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: BeritaAcaraPengoperasianTersus): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<BeritaAcaraPengoperasianTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTersus> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersus>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `count`), request);
    }
    
    public postAsync(model: BeritaAcaraPengoperasianTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public putAsync(model: BeritaAcaraPengoperasianTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public getAllFeasibleForPermitAsync(query?: Query): Observable<BeritaAcaraPengoperasianTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `feasible-for-permit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTersusNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersusNote[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: BeritaAcaraPengoperasianTersusNote): Observable<BeritaAcaraPengoperasianTersusNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersusNote>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTersusChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersusChecklist[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: BeritaAcaraPengoperasianTersusChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<BeritaAcaraPengoperasianTersusTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPengoperasianTersusTransaction>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `assign-audit-date`), request);
    }
    
    public getAllPortAuthorityVerificationTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `verification`), request);
    }
    
    public getAllPortAuthorityApprovalTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `task`, `port-authority`, `approval`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `submit`), request);
    }
    
    public assignAuditDateAsync(id: number, model: AssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-audit-date`), request);
    }
    
    public updateAuditorPortAuthorityAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `auditor`), request);
    }
    
    public updateTestVesselPortAuthorityAsync(id: number, model: BeritaAcaraPengoperasianTersusUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `test-vessel`), request);
    }
    
    public updateConclusionPortAuthorityAsync(id: number, model: BeritaAcaraPengoperasianTersusUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `conclusion`), request);
    }
    
    public updateTersusPortAuthorityAsync(id: number, model: Tersus): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `tersus`), request);
    }
    
    public approveVerificationPortAuthorityAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-verification`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `${id.toString()}`, `approve`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `berita-acara`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
}
