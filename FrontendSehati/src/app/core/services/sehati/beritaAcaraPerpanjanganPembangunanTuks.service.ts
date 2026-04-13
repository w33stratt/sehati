import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { BeritaAcaraPerpanjanganPembangunanTuks } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuks';
import { BeritaAcaraPerpanjanganPembangunanTuksNote } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksNote';
import { BeritaAcaraPerpanjanganPembangunanTuksChecklist } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksChecklist';
import { BeritaAcaraPerpanjanganPembangunanTuksTransaction } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksTransaction';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { AssignAuditDateDto } from '@app/core/models/gen/assignAuditDateDto';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { BeritaAcaraPerpanjanganPembangunanTuksUpdateConclusionDto } from '@app/core/models/gen/beritaAcaraPerpanjanganPembangunanTuksUpdateConclusionDto';
import { Tuks } from '@app/core/models/gen/tuks';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class BeritaAcaraPerpanjanganPembangunanTuksService implements CrudServiceAsync<BeritaAcaraPerpanjanganPembangunanTuks, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: BeritaAcaraPerpanjanganPembangunanTuks): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: BeritaAcaraPerpanjanganPembangunanTuks): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: BeritaAcaraPerpanjanganPembangunanTuks): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<BeritaAcaraPerpanjanganPembangunanTuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPembangunanTuks> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuks>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `count`), request);
    }
    
    public postAsync(model: BeritaAcaraPerpanjanganPembangunanTuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, ``), request);
    }
    
    public putAsync(model: BeritaAcaraPerpanjanganPembangunanTuks): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`), request);
    }
    
    public getAllFeasibleForPermitAsync(query?: Query): Observable<BeritaAcaraPerpanjanganPembangunanTuks[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuks[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `feasible-for-permit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPembangunanTuksNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuksNote[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: BeritaAcaraPerpanjanganPembangunanTuksNote): Observable<BeritaAcaraPerpanjanganPembangunanTuksNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuksNote>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `note`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPembangunanTuksChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuksChecklist[]>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: BeritaAcaraPerpanjanganPembangunanTuksChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `checklist`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<BeritaAcaraPerpanjanganPembangunanTuksTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<BeritaAcaraPerpanjanganPembangunanTuksTransaction>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `task`, `port-authority`, `assign-audit-date`), request);
    }
    
    public getAllPortAuthorityVerificationTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `task`, `port-authority`, `verification`), request);
    }
    
    public getAllNavigationDistrictVerificationTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `task`, `navigation-district`, `verification`), request);
    }
    
    public getAllPortAuthorityApprovalTasksAsync(query?: Query): Observable<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<BeritaAcaraPerpanjanganPembangunanTuks>>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `task`, `port-authority`, `approval`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `submit`), request);
    }
    
    public assignAuditDateAsync(id: number, model: AssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-audit-date`), request);
    }
    
    public updateAuditorPortAuthorityAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `port-authority`, `auditor`), request);
    }
    
    public updateAuditorNavigationDistrictAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `navigation-district`, `auditor`), request);
    }
    
    public updateConclusionPortAuthorityAsync(id: number, model: BeritaAcaraPerpanjanganPembangunanTuksUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `port-authority`, `conclusion`), request);
    }
    
    public updateConclusionNavigationDistrictAsync(id: number, model: BeritaAcaraPerpanjanganPembangunanTuksUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `navigation-district`, `conclusion`), request);
    }
    
    public updateTuksPortAuthorityAsync(id: number, model: Tuks): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `port-authority`, `tuks`), request);
    }
    
    public updateTuksNavigationDistrictAsync(id: number, model: Tuks): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `navigation-district`, `tuks`), request);
    }
    
    public approveVerificationPortAuthorityAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `port-authority`, `approve-verification`), request);
    }
    
    public approveVerificationNavigationDistrictAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `navigation-district`, `approve-verification`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `${id.toString()}`, `approve`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tuks`, `perpanjangan`, `pembangunan`, `berita-acara`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
}
