import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { PembangunanTersus } from '@app/core/models/gen/pembangunanTersus';
import { PembangunanTersusNote } from '@app/core/models/gen/pembangunanTersusNote';
import { PembangunanTersusTransaction } from '@app/core/models/gen/pembangunanTersusTransaction';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { PembangunanTersusChecklist } from '@app/core/models/gen/pembangunanTersusChecklist';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { UpdateBillingStatusDto } from '@app/core/models/gen/updateBillingStatusDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class PembangunanTersusService implements CrudServiceAsync<PembangunanTersus, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: PembangunanTersus): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: PembangunanTersus): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: PembangunanTersus): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<PembangunanTersus[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanTersus[]>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<PembangunanTersus> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanTersus>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `count`), request);
    }
    
    public postAsync(model: PembangunanTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, ``), request);
    }
    
    public putAsync(model: PembangunanTersus): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `tersus`, `pembangunan`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<PembangunanTersusNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanTersusNote[]>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: PembangunanTersusNote): Observable<PembangunanTersusNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<PembangunanTersusNote>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<PembangunanTersusTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanTersusTransaction>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public downloadPrivateAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `download`, `private`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public mockAsync(query?: Query): Observable<void> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<void>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `mock`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<PembangunanTersusChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanTersusChecklist[]>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: PembangunanTersusChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateExpiredMonthsAsync(id: number, model: number | null): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `expired-months`), request);
    }
    
    public updateAdditionalProvisionsAsync(id: number, model: string[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `additional-provisions`), request);
    }
    
    public getAllEvaluatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `task`, `evaluator`, `approval`), request);
    }
    
    public getAllCoordinatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `task`, `coordinator`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `task`, `direktur`, `approval`), request);
    }
    
    public getAllKabagHukumApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `task`, `kabag-hukum`, `approval`), request);
    }
    
    public getAllDirjenApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanTersus>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanTersus>>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `task`, `dirjen`, `approval`), request);
    }
    
    public approveEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `evaluator`, `approve`), request);
    }
    
    public approveCoordinatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `coordinator`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveDirekturAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `direktur`, `approve`), request);
    }
    
    public approveKabagHukumAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `kabag-hukum`, `approve`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `approve`), request);
    }
    
    public generateBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `billing`, `generate`), request);
    }
    
    public updateBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `billing`, `status`), request);
    }
    
    public renewBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `billing`, `renew`), request);
    }
    
    public generateInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `invoice`, `generate`), request);
    }
    
    public generateReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `tersus`, `pembangunan`, `${id.toString()}`, `receipt`, `generate`), request);
    }
    
}
