import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { PembongkaranInstalasiPerairan } from '@app/core/models/gen/pembongkaranInstalasiPerairan';
import { PembongkaranInstalasiPerairanNote } from '@app/core/models/gen/pembongkaranInstalasiPerairanNote';
import { PembongkaranInstalasiPerairanTransaction } from '@app/core/models/gen/pembongkaranInstalasiPerairanTransaction';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { PembongkaranInstalasiPerairanChecklist } from '@app/core/models/gen/pembongkaranInstalasiPerairanChecklist';
import { PermitExpiredDurationDto } from '@app/core/models/gen/permitExpiredDurationDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { UpdateBillingStatusDto } from '@app/core/models/gen/updateBillingStatusDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class PembongkaranInstalasiPerairanService implements CrudServiceAsync<PembongkaranInstalasiPerairan, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: PembongkaranInstalasiPerairan): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: PembongkaranInstalasiPerairan): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: PembongkaranInstalasiPerairan): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<PembongkaranInstalasiPerairan[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembongkaranInstalasiPerairan[]>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<PembongkaranInstalasiPerairan> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembongkaranInstalasiPerairan>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `count`), request);
    }
    
    public postAsync(model: PembongkaranInstalasiPerairan): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, ``), request);
    }
    
    public putAsync(model: PembongkaranInstalasiPerairan): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<PembongkaranInstalasiPerairanNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembongkaranInstalasiPerairanNote[]>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: PembongkaranInstalasiPerairanNote): Observable<PembongkaranInstalasiPerairanNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<PembongkaranInstalasiPerairanNote>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<PembongkaranInstalasiPerairanTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembongkaranInstalasiPerairanTransaction>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public mockAsync(query?: Query): Observable<void> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<void>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `mock`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<PembongkaranInstalasiPerairanChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PembongkaranInstalasiPerairanChecklist[]>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: PembongkaranInstalasiPerairanChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateExpiredMonthsAsync(id: number, model: number | null): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `expired-months`), request);
    }
    
    public updateExpiredDurationAsync(id: number, model: PermitExpiredDurationDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `expired-duration`), request);
    }
    
    public getAllEvaluatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `evaluator`, `approval`), request);
    }
    
    public getAllCoordinatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `coordinator`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `direktur`, `approval`), request);
    }
    
    public getAllKabagHukumApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `kabag-hukum`, `approval`), request);
    }
    
    public getAllSesditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `sesdit`, `approval`), request);
    }
    
    public getAllDirjenApprovalTasksAsync(query?: Query): Observable<PaginatedResult<PembongkaranInstalasiPerairan>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<PembongkaranInstalasiPerairan>>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `task`, `dirjen`, `approval`), request);
    }
    
    public approveEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `evaluator`, `approve`), request);
    }
    
    public updateEvaluatorFormAsync(id: number, model: PembongkaranInstalasiPerairan): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `evaluator`, `form`), request);
    }
    
    public approveCoordinatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `coordinator`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveDirekturAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `direktur`, `approve`), request);
    }
    
    public approveKabagHukumAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `kabag-hukum`, `approve`), request);
    }
    
    public approveSesditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `sesdit`, `approve`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `approve`), request);
    }
    
    public generateBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `billing`, `generate`), request);
    }
    
    public updateBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `billing`, `status`), request);
    }
    
    public renewBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `billing`, `renew`), request);
    }
    
    public generateInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `invoice`, `generate`), request);
    }
    
    public generateReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `pembongkaran-instalasi`, `${id.toString()}`, `receipt`, `generate`), request);
    }
    
}
