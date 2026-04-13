import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { PengoperasianTersus } from '@app/core/models/gen/pengoperasianTersus';
import { PengoperasianTersusNote } from '@app/core/models/gen/pengoperasianTersusNote';
import { PengoperasianTersusTransaction } from '@app/core/models/gen/pengoperasianTersusTransaction';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { PengoperasianTersusChecklist } from '@app/core/models/gen/pengoperasianTersusChecklist';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class PengoperasianTersusService implements CrudServiceAsync<PengoperasianTersus, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: PengoperasianTersus): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: PengoperasianTersus): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: PengoperasianTersus): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<PengoperasianTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PengoperasianTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<PengoperasianTersus> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PengoperasianTersus>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `count`), request);
    }
    
    public postAsync(model: PengoperasianTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, ``), request);
    }
    
    public putAsync(model: PengoperasianTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<PengoperasianTersusNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PengoperasianTersusNote[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: PengoperasianTersusNote): Observable<PengoperasianTersusNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<PengoperasianTersusNote>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<PengoperasianTersusTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PengoperasianTersusTransaction>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public mockAsync(query?: Query): Observable<void> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<void>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `mock`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<PengoperasianTersusChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PengoperasianTersusChecklist[]>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: PengoperasianTersusChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateExpiredMonthsAsync(id: number, model: number | null): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `expired-months`), request);
    }
    
    public updateAdditionalProvisionsAsync(id: number, model: string[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `additional-provisions`), request);
    }
    
    public getAllEvaluatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `task`, `evaluator`, `approval`), request);
    }
    
    public getAllCoordinatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `task`, `coordinator`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `task`, `direktur`, `approval`), request);
    }
    
    public getAllKabagHukumApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PengoperasianTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PengoperasianTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `task`, `kabag-hukum`, `approval`), request);
    }
    
    public approveEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `evaluator`, `approve`), request);
    }
    
    public approveCoordinatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `coordinator`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveKabagHukumAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `kabag-hukum`, `approve`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `approve`), request);
    }
    
    public finalizeAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pengoperasian`, `${id.toString()}`, `finalize`), request);
    }
    
}
