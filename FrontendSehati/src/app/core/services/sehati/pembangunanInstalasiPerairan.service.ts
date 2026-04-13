import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { PembangunanInstalasiPerairan } from '@app/core/models/gen/pembangunanInstalasiPerairan';
import { PembangunanInstalasiPerairanNote } from '@app/core/models/gen/pembangunanInstalasiPerairanNote';
import { PembangunanInstalasiPerairanTransaction } from '@app/core/models/gen/pembangunanInstalasiPerairanTransaction';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { PembangunanInstalasiPerairanChecklist } from '@app/core/models/gen/pembangunanInstalasiPerairanChecklist';
import { PermitExpiredDurationDto } from '@app/core/models/gen/permitExpiredDurationDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { UpdateBillingStatusDto } from '@app/core/models/gen/updateBillingStatusDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class PembangunanInstalasiPerairanService implements CrudServiceAsync<PembangunanInstalasiPerairan, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: PembangunanInstalasiPerairan): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: PembangunanInstalasiPerairan): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: PembangunanInstalasiPerairan): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<PembangunanInstalasiPerairan[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanInstalasiPerairan[]>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<PembangunanInstalasiPerairan> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanInstalasiPerairan>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `count`), request);
    }
    
    public postAsync(model: PembangunanInstalasiPerairan): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, ``), request);
    }
    
    public putAsync(model: PembangunanInstalasiPerairan): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<PembangunanInstalasiPerairanNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanInstalasiPerairanNote[]>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: PembangunanInstalasiPerairanNote): Observable<PembangunanInstalasiPerairanNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<PembangunanInstalasiPerairanNote>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<PembangunanInstalasiPerairanTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanInstalasiPerairanTransaction>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public mockAsync(query?: Query): Observable<void> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<void>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `mock`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<PembangunanInstalasiPerairanChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembangunanInstalasiPerairanChecklist[]>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: PembangunanInstalasiPerairanChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateExpiredMonthsAsync(id: number, model: number | null): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `expired-months`), request);
    }
    
    public updateExpiredDurationAsync(id: number, model: PermitExpiredDurationDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `expired-duration`), request);
    }
    
    public getAllEvaluatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `evaluator`, `approval`), request);
    }
    
    public getAllCoordinatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `coordinator`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `direktur`, `approval`), request);
    }
    
    public getAllKabagHukumApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `kabag-hukum`, `approval`), request);
    }
    
    public getAllSesditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `sesdit`, `approval`), request);
    }
    
    public getAllDirjenApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembangunanInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembangunanInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `task`, `dirjen`, `approval`), request);
    }
    
    public approveEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `evaluator`, `approve`), request);
    }
    
    public updateEvaluatorFormAsync(id: number, model: PembangunanInstalasiPerairan): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `evaluator`, `form`), request);
    }
    
    public approveCoordinatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `coordinator`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveDirekturAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `direktur`, `approve`), request);
    }
    
    public approveKabagHukumAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `kabag-hukum`, `approve`), request);
    }
    
    public approveSesditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `sesdit`, `approve`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `approve`), request);
    }
    
    public generateBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `billing`, `generate`), request);
    }
    
    public updateBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `billing`, `status`), request);
    }
    
    public renewBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `billing`, `renew`), request);
    }
    
    public generateInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `invoice`, `generate`), request);
    }
    
    public generateReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembangunan-instalasi`, `${id.toString()}`, `receipt`, `generate`), request);
    }
    
}
