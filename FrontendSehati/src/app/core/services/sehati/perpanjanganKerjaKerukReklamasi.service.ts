import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { PerpanjanganKerjaKerukReklamasiFeasibleForPermitDto } from '@app/core/models/gen/perpanjanganKerjaKerukReklamasiFeasibleForPermitDto';
import { KerjaKerukReklamasiNote } from '@app/core/models/gen/kerjaKerukReklamasiNote';
import { KerjaKerukReklamasiTransaction } from '@app/core/models/gen/kerjaKerukReklamasiTransaction';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { KerjaKerukReklamasiChecklist } from '@app/core/models/gen/kerjaKerukReklamasiChecklist';
import { PermitExpiredDurationDto } from '@app/core/models/gen/permitExpiredDurationDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { AssignAuditDateDto } from '@app/core/models/gen/assignAuditDateDto';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { UpdateBillingStatusDto } from '@app/core/models/gen/updateBillingStatusDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class PerpanjanganKerjaKerukReklamasiService implements CrudServiceAsync<KerjaKerukReklamasi, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: KerjaKerukReklamasi): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: KerjaKerukReklamasi): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: KerjaKerukReklamasi): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<KerjaKerukReklamasi[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<KerjaKerukReklamasi[]>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<KerjaKerukReklamasi> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<KerjaKerukReklamasi>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `count`), request);
    }
    
    public postAsync(model: KerjaKerukReklamasi): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, ``), request);
    }
    
    public putAsync(model: KerjaKerukReklamasi): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`), request);
    }
    
    public getAllFeasibleForPermitAsync(query?: Query): Observable<PerpanjanganKerjaKerukReklamasiFeasibleForPermitDto[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PerpanjanganKerjaKerukReklamasiFeasibleForPermitDto[]>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `feasible-for-permit`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<KerjaKerukReklamasiNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<KerjaKerukReklamasiNote[]>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: KerjaKerukReklamasiNote): Observable<KerjaKerukReklamasiNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<KerjaKerukReklamasiNote>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<KerjaKerukReklamasiTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<KerjaKerukReklamasiTransaction>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public mockAsync(query?: Query): Observable<void> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<void>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `mock`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<KerjaKerukReklamasiChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<KerjaKerukReklamasiChecklist[]>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: KerjaKerukReklamasiChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateExpiredMonthsAsync(id: number, model: number | null): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `expired-months`), request);
    }
    
    public updateExpiredDurationAsync(id: number, model: PermitExpiredDurationDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `expired-duration`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `evaluator`, `assign-audit-date`), request);
    }
    
    public getAllEvaluatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `evaluator`, `approval`), request);
    }
    
    public getAllCoordinatorApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `coordinator`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `direktur`, `approval`), request);
    }
    
    public getAllKabagHukumApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `kabag-hukum`, `approval`), request);
    }
    
    public getAllSesditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `sesdit`, `approval`), request);
    }
    
    public getAllDirjenApprovalTasksAsync(query?: Query): Observable<PaginatedResult<KerjaKerukReklamasi>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<KerjaKerukReklamasi>>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `task`, `dirjen`, `approval`), request);
    }
    
    public assignAuditDateAsync(id: number, model: AssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `approve-audit-date`), request);
    }
    
    public approveEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `evaluator`, `approve`), request);
    }
    
    public updateEvaluatorFormAsync(id: number, model: KerjaKerukReklamasi): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `evaluator`, `form`), request);
    }
    
    public approveCoordinatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `coordinator`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveDirekturAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `direktur`, `approve`), request);
    }
    
    public approveKabagHukumAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `kabag-hukum`, `approve`), request);
    }
    
    public approveSesditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `sesdit`, `approve`), request);
    }
    
    public approveAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `approve`), request);
    }
    
    public generateBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `billing`, `generate`), request);
    }
    
    public updateBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `billing`, `status`), request);
    }
    
    public renewBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `billing`, `renew`), request);
    }
    
    public generateInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `invoice`, `generate`), request);
    }
    
    public generateReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `keruk-reklamasi`, `perpanjangan`, `${id.toString()}`, `receipt`, `generate`), request);
    }
    
}
