import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import urlJoin from 'proper-url-join';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { HttpClientRequestHelper as RequestHelper } from '@app/core/helpers/httpclient-request';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakNote } from '@app/core/models/gen/siukakNote';
import { SiukakTransaction } from '@app/core/models/gen/siukakTransaction';
import { Upload } from '@app/core/models/gen/upload';
import { UploadFileDto } from '@app/core/models/gen/uploadFileDto';
import { SiukakChecklist } from '@app/core/models/gen/siukakChecklist';
import { InquiryNibLegalResponseDto } from '@app/core/models/gen/inquiryNibLegalResponseDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { AssignEvaluatorDto } from '@app/core/models/gen/assignEvaluatorDto';
import { SiukakAssignAuditDateDto } from '@app/core/models/gen/siukakAssignAuditDateDto';
import { SiukakUpdateEvaluatorVerificationDto } from '@app/core/models/gen/siukakUpdateEvaluatorVerificationDto';
import { UpdateAuditorDto } from '@app/core/models/gen/updateAuditorDto';
import { SiukakUpdateConclusionDto } from '@app/core/models/gen/siukakUpdateConclusionDto';
import { SiukakUploadNcDto } from '@app/core/models/gen/siukakUploadNcDto';
import { SiukakAssignPermitNumberDto } from '@app/core/models/gen/siukakAssignPermitNumberDto';
import { SiukakInputFormNumberDto } from '@app/core/models/gen/siukakInputFormNumberDto';
import { SimponiBilling } from '@app/core/models/gen/simponiBilling';
import { UpdateBillingStatusDto } from '@app/core/models/gen/updateBillingStatusDto';
import { CrudServiceAsync } from '@app/core/services/crud';

@Injectable({ providedIn: 'root' })
export class SiukakService implements CrudServiceAsync<Siukak, number> {
    
    private serverUrl: string;

    constructor(
        private environmentService: EnvironmentService,
        private httpClient: HttpClient) {        
        this.serverUrl = this.environmentService.getServiceSehatiUrl();
    }
    
    public createOrUpdateAsync(model: Siukak): Observable<number> {
        if (!model['id']) {
            return this.createAsync(model);
        } else if (model['id']) {
            return this.updateAsync(model);
        }
    }

    public createAsync(model: Siukak): Observable<number> {
        return this.postAsync(model);
    }

    public updateAsync(model: Siukak): Observable<number> {
        return this.putAsync(model);
    }
    
    public getAllAsync(query?: Query): Observable<Siukak[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Siukak[]>('GET', urlJoin(this.serverUrl, `siukak`, ``), request);
    }
    
    public getAsync(id: number, query?: Query): Observable<Siukak> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<Siukak>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`), request);
    }
    
    public countAsync(query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `siukak`, `count`), request);
    }
    
    public postAsync(model: Siukak): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('POST', urlJoin(this.serverUrl, `siukak`, ``), request);
    }
    
    public putAsync(model: Siukak): Observable<number> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<number>('PUT', urlJoin(this.serverUrl, `siukak`, ``), request);
    }
    
    public deleteAsync(id: number): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            null,
            false
        );
        
        return this.httpClient.request<number>('DELETE', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`), request);
    }
    
    public getAllNotesAsync(id: number, query?: Query): Observable<SiukakNote[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SiukakNote[]>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `note`), request);
    }
    
    public createNoteAsync(id: number, model: SiukakNote): Observable<SiukakNote> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<SiukakNote>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `note`), request);
    }
    
    public previewAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `preview`), request);
    }
    
    public getLastTransactionAsync(id: number, query?: Query): Observable<SiukakTransaction> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SiukakTransaction>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `transaction`, `last`), request);
    }
    
    public uploadFileAsync(model: FormData): Observable<Upload> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        request.headers = request.headers.delete('Content-Type');
        return this.httpClient.request<Upload>('POST', urlJoin(this.serverUrl, `siukak`, `upload`, `file`), request);
    }
    
    public downloadAsync(folder: string, file: string, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        request.responseType = 'blob';
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `siukak`, `download`, `${folder.toString()}`, `${file.toString()}`), request);
    }
    
    public submitAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `submit`), request);
    }
    
    public getAllChecklistsAsync(id: number, query?: Query): Observable<SiukakChecklist[]> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SiukakChecklist[]>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `checklist`), request);
    }
    
    public updateChecklistsAsync(id: number, model: SiukakChecklist[]): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `checklist`), request);
    }
    
    public getOssLegalDataAsync(nib: string, query?: Query): Observable<InquiryNibLegalResponseDto> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<InquiryNibLegalResponseDto>('GET', urlJoin(this.serverUrl, `siukak`, `oss`, `${nib.toString()}`, `legal`), request);
    }
    
    public getAllPtsaApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `ptsa`, `approval`), request);
    }
    
    public getAllAssignEvaluatorTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `assign-evaluator`), request);
    }
    
    public getAllAssignAuditDateTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `assign-audit-date`), request);
    }
    
    public getAllEvaluatorVerificationTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `evaluator`, `verification`), request);
    }
    
    public getAllNcUploadTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `nc-upload`), request);
    }
    
    public getAllKasiApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `kasi`, `approval`), request);
    }
    
    public getAllKasubditApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `kasubdit`, `approval`), request);
    }
    
    public getAllDirekturApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `direktur`, `approval`), request);
    }
    
    public getAllKabagHukumApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `kabag-hukum`, `approval`), request);
    }
    
    public getAllAssignPermitNumberTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `assign-permit-number`), request);
    }
    
    public getAllDirjenApprovalTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `dirjen`, `approval`), request);
    }
    
    public getAllDirjenSignatureTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `dirjen`, `signature`), request);
    }
    
    public getAllFinalizeTasksAsync(query?: Query): Observable<PaginatedResult<Siukak>> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<PaginatedResult<Siukak>>('GET', urlJoin(this.serverUrl, `siukak`, `task`, `finalize`), request);
    }
    
    public approvePtsaAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `ptsa`, `approve`), request);
    }
    
    public assignEvaluatorAsync(id: number, model: AssignEvaluatorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `assign-evaluator`), request);
    }
    
    public approveAssignEvaluatorAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `approve-assign-evaluator`), request);
    }
    
    public assignAuditDateAsync(id: number, model: SiukakAssignAuditDateDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `assign-audit-date`), request);
    }
    
    public approveAuditDateAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `approve-audit-date`), request);
    }
    
    public updateEvaluatorVerificationAsync(id: number, model: SiukakUpdateEvaluatorVerificationDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `evaluator`, `verification`), request);
    }
    
    public updateAuditorEvaluatorAsync(id: number, model: UpdateAuditorDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `evaluator`, `auditor`), request);
    }
    
    public updateConclusionEvaluatorAsync(id: number, model: SiukakUpdateConclusionDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `evaluator`, `conclusion`), request);
    }
    
    public approveEvaluatorVerificationAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `evaluator`, `approve-verification`), request);
    }
    
    public uploadNcAsync(id: number, model: SiukakUploadNcDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `upload-nc`), request);
    }
    
    public approveNcUploadAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `approve-nc-upload`), request);
    }
    
    public approveKasiAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `kasi`, `approve`), request);
    }
    
    public approveKasubditAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `kasubdit`, `approve`), request);
    }
    
    public approveDirekturAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `direktur`, `approve`), request);
    }
    
    public approveKabagHukumAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `kabag-hukum`, `approve`), request);
    }
    
    public assignPermitNumberAsync(id: number, model: SiukakAssignPermitNumberDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `assign-permit-number`), request);
    }
    
    public approvePermitNumberAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `approve-permit-number`), request);
    }
    
    public approveDirjenAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `dirjen`, `approve`), request);
    }
    
    public signAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `dirjen`, `sign`), request);
    }
    
    public inputFormNumberAsync(id: number, model: SiukakInputFormNumberDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `input-form-number`), request);
    }
    
    public finalizeAsync(id: number, model: ApproveTaskDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `finalize`), request);
    }
    
    public generateEvaluationBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `billing`, `evaluation`, `generate`), request);
    }
    
    public updateEvaluationBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `billing`, `evaluation`, `status`), request);
    }
    
    public renewEvaluationBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `billing`, `evaluation`, `renew`), request);
    }
    
    public generateEvaluationInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `invoice`, `evaluation`, `generate`), request);
    }
    
    public generateEvaluationReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `receipt`, `evaluation`, `generate`), request);
    }
    
    public generateBillingAsync(id: number, query?: Query): Observable<SimponiBilling> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<SimponiBilling>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `billing`, `generate`), request);
    }
    
    public updateBillingStatusAsync(id: number, model: UpdateBillingStatusDto): Observable<any> {
        let request = RequestHelper.getRequest(
            model,
            null,
            false
        );
        
        return this.httpClient.request<any>('POST', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `billing`, `status`), request);
    }
    
    public renewBillingAsync(id: number, query?: Query): Observable<any> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<any>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `billing`, `renew`), request);
    }
    
    public generateInvoiceAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `invoice`, `generate`), request);
    }
    
    public generateReceiptAsync(id: number, query?: Query): Observable<number> {
        let request = RequestHelper.getRequest(
            null,
            query,
            false
        );
        
        return this.httpClient.request<number>('GET', urlJoin(this.serverUrl, `siukak`, `${id.toString()}`, `receipt`, `generate`), request);
    }
    
}
