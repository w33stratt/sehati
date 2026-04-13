import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageNote } from '@app/core/models/gen/salvageNote';
import { SalvageTransaction } from '@app/core/models/gen/salvageTransaction';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { SalvageChecklist } from '@app/core/models/gen/salvageChecklist';
import { PermitExpiredDurationDto } from '@app/core/models/gen/permitExpiredDurationDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { UpdateBillingStatusDto } from '@app/core/models/gen/updateBillingStatusDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class SalvageService implements CrudServiceAsync<Salvage, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: Salvage): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Salvage): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: Salvage): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Salvage[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Salvage[]>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<Salvage> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Salvage>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `count`), request);
    }
    
    public postAsync(model: Salvage): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, ``), request);
    }
    
    public putAsync(model: Salvage): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `pba`, `salvage`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<SalvageNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SalvageNote[]>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: SalvageNote): Observable<SalvageNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<SalvageNote>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `note`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<SalvageTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SalvageTransaction>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public mockAsync(query?: Query): Observable<void> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<void>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `mock`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `preview`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<SalvageChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SalvageChecklist[]>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: SalvageChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateExpiredMonthsAsync(id: number, model: number | null): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `expired-months`), request);
    }
    
    public updateExpiredDurationAsync(id: number, model: PermitExpiredDurationDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `expired-duration`), request);
    }
    
    public getAllEvaluatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Salvage>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Salvage>>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `task`, `evaluator`, `approval`), request);
    }
    
    public getAllCoordinatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Salvage>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Salvage>>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `task`, `coordinator`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Salvage>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Salvage>>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Salvage>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Salvage>>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `task`, `direktur`, `approval`), request);
    }
    
    public approveEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `evaluator`, `approve`), request);
    }
    
    public updateEvaluatorFormAsync(id: number, model: Salvage): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `evaluator`, `form`), request);
    }
    
    public approveCoordinatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `coordinator`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `approve`), request);
    }
    
    public generateInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `invoice`, `generate`), request);
    }
    
    public generateReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `receipt`, `generate`), request);
    }
    
    public generateBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `billing`, `generate`), request);
    }
    
    public updateBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `billing`, `status`), request);
    }
    
    public renewBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `pba`, `salvage`, `${id.toString()}`, `billing`, `renew`), request);
    }
    
}
