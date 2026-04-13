import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { Rso } from '@app/core/models/gen/rso';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { RsoStatus } from '@app/core/models/gen/rsoStatus';
import { RsoTask } from '@app/core/models/gen/rsoTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { SharedService } from '@app/core/services/shared.service';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { ApproveTaskComponent } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import {
  Observable,
  Subject,
  catchError,
  debounceTime,
  filter,
  mergeMap,
  of,
  takeUntil,
  tap,
} from 'rxjs';
import { RsoViewComponent } from './rso-view.component';
import { RsoAssignAuditDateFormComponent } from '../rso-form/rso-assign-audit-date-form.component';
import { RsoUploadPresentationReportFormComponent } from '../rso-form/rso-upload-presentation-report-form.component';
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { getLayananApprovalMessage } from '@app/core/models/layanan.message';
import { LayananType } from '@app/core/models/gen/layananType';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-rso-task-list',
  templateUrl: './rso-task-list.component.html',
  styleUrls: ['./rso-task-list.component.less'],
})
export class RsoTaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: Rso[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  defaultSort: string = 'id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;
  selectedEntityId: any;
  isSidebarVisible: boolean = false;

  task: string;
  LayananType = LayananType;

  SehatiRole = SehatiRole;
  RsoTask = RsoTask;
  RsoStatus = RsoStatus;
  RsoDocumentType = RsoDocumentType;

  serviceSehatiUrl: string;

  getAllNoteFn = this.rsoService.getAllNotesAsync.bind(this.rsoService);
  createNoteFn = this.rsoService.createNoteAsync.bind(this.rsoService);
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rsoService: RsoService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService
  ) { }

  ngOnInit(): void {
    this.task = this.route.snapshot.data.task;

    let title = '';

    switch (this.task) {
      case RsoTask.AssignAuditDate:
        this.query.queryType = 'task';
        title = 'Penentuan Tanggal Presentasi';
        break;
      case RsoTask.PresentationUpload:
        this.query.queryType = 'task';
        title = 'Unggah Berita Acara Presentasi';
        break;
      case RsoTask.EvaluatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Evaluator';
        break;
      case RsoTask.CoordinatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Koordinator';
        break;
      case RsoTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kasubdit';
        break;
      case RsoTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Direktur';
        break;
      case RsoTask.KabagHukumApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kabag Hukum';
        break;
      case RsoTask.SesditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Sesdit';
        break;
      case RsoTask.DirjenApproval:
        this.query.queryType = 'task';
        title = 'Persetujuan Dirjen';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' RSO');
    this.setQueryParamsListener();
    this.serviceSehatiUrl = this.environmentService.getServiceSehatiUrl();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe((params) => {
        let { page, perPage, keywords, sort, queryType, state, ...rest } =
          params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          queryType: queryType || this.query.queryType,
          ...rest,
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;

    let fetch$: Observable<PaginatedResult<Rso>>;

    switch (this.task) {
      case RsoTask.AssignAuditDate:
        fetch$ = this.rsoService.getAllAssignAuditDateTasksAsync(query);
        break;
      case RsoTask.PresentationUpload:
        fetch$ = this.rsoService.getAllPresentationUploadTasksAsync(query);
        break;
      case RsoTask.EvaluatorApproval:
        fetch$ = this.rsoService.getAllEvaluatorApprovalTasksAsync(query);
        break;
      case RsoTask.CoordinatorApproval:
        fetch$ = this.rsoService.getAllCoordinatorApprovalTasksAsync(query);
        break;
      case RsoTask.KasubditApproval:
        fetch$ = this.rsoService.getAllKasubditApprovalTasksAsync(query);
        break;
      case RsoTask.DirekturApproval:
        fetch$ = this.rsoService.getAllDirekturApprovalTasksAsync(query);
        break;
      case RsoTask.KabagHukumApproval:
        fetch$ = this.rsoService.getAllKabagHukumApprovalTasksAsync(query);
        break;
      case RsoTask.SesditApproval:
        fetch$ = this.rsoService.getAllSesditApprovalTasksAsync(query);
        break;
      case RsoTask.DirjenApproval:
        fetch$ = this.rsoService.getAllDirjenApprovalTasksAsync(query);
        break;
    }

    fetch$.subscribe((data) => {
      this.entities = data.entities;
      this.totalEntities = data.count;
      this.isLoading = false;
    });
  }

  onQueryParamsChange(params: NzTableQueryParams): void {
    if (this.isFirstLoading) {
      this.isFirstLoading = false;
      return;
    }

    this.query.page = params.pageIndex;
    this.query.perPage = params.pageSize;
    this.query.sort = getNzSortString(params) || this.defaultSort;

    let queryParams = {
      page: this.query.page,
      perPage: this.query.perPage,
      sort: this.query.sort,
    };
    this.router.navigate([], {
      queryParams: queryParams,
      queryParamsHandling: 'merge',
    });
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], {
      queryParams: filter,
      queryParamsHandling: 'merge',
    });
  }

  view(entity: Rso): void {
    let modal = this.modalService.create<RsoViewComponent>({
      nzTitle: 'Lihat RSO',
      nzContent: RsoViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
      nzFooter: null,
    });

    const instance = modal.getContentComponent();
    instance.permitId = entity.id;
  }
  
  showProgressTrackerStatusModal(entity: Rso): void {
    let layananType = LayananType.Rso;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap(config => config.statuses).concat([777, 888, 999]);

    this.rsoService
      .getLastTransactionAsync(entity.id, { st: statuses })
      .subscribe(transaction => {
        let modal = this.modalService.create<TransactionTimelineComponent>({
          nzTitle: 'Status',
          nzContent: TransactionTimelineComponent,
          nzViewContainerRef: this.viewContainerRef,
          nzFooter: null,
          nzWidth: '30%',
          nzStyle: { top: '20px' }
        });
    
        let instance = modal.getContentComponent();        
        instance.layananType = layananType;
        instance.lastTransaction = transaction;
      });
  }

  showApprovalModal(entity: Rso): void {
    let title: string;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;
    let approvalAction: number = ApprovalAction.None;
    let approvalTask: ApproveTaskDto;

    switch (this.task) {
      case RsoTask.AssignAuditDate:
        title = 'Form Penentuan Tanggal Presentasi';
        approvalAction = ApprovalAction.Revise;
        approveFn$ = (id, model) =>
          this.rsoService.approveAuditDateAsync(id, model);
        break;
      case RsoTask.PresentationUpload:
        title = 'Form Upload Presentasi';
        approveFn$ = (id, model) =>
          this.rsoService.approvePresentationUploadAsync(id, model);
        break;
      case RsoTask.EvaluatorApproval:
        title = 'Form Verifikasi Evaluator';
        approvalAction = ApprovalAction.Revise;
        approveFn$ = (id, model) =>
          this.rsoService.approveEvaluatorAsync(id, model);
        break;
      case RsoTask.CoordinatorApproval:
        title = 'Form Verifikasi Koordinator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.rsoService.approveCoordinatorAsync(id, model);
        break;
      case RsoTask.KasubditApproval:
        title = 'Form Verifikasi Kasubdit';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.rsoService.approveKasubditAsync(id, model);
        break;
      case RsoTask.DirekturApproval:
        title = 'Form Verifikasi Direktur';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.rsoService.approveDirekturAsync(id, model);
        break;
      case RsoTask.KabagHukumApproval:
        title = 'Form Verifikasi Kabag Hukum';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.rsoService.approveKabagHukumAsync(id, model);
        break;
      case RsoTask.SesditApproval:
        title = 'Form Verifikasi Sesdit';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.rsoService.approveSesditAsync(id, model);
        break;
      case RsoTask.DirjenApproval:
        title = 'Form Persetujuan Dirjen';
        approvalAction = ApprovalAction.Return | ApprovalAction.Passphrase;
        approveFn$ = (id, model) => this.rsoService.approveAsync(id, model);
        break;
      default:
        break;
    }

    let modal = this.modalService.create<ApproveTaskComponent>({
      nzTitle: `${title}`,
      nzContent: ApproveTaskComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.taskId = entity.taskId;
    instance.approvalAction = approvalAction;
    instance.approvalSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        tap((model) => approvalTask = model),
        filter((model) => model !== null),
        mergeMap((model) =>
          approveFn$(entity.id, model).pipe(
            catchError(err => { 
              instance.isSubmitting = false;
              return this.catchError(err);
            })
          )
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          let message = getLayananApprovalMessage(approvalTask, this.task);
          this.notification.success(null, message);
          this.fetch(this.query);
          this.sharedService.refreshTaskCount();
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showPreviewModal(entity: Rso): void {
    let modal = this.modalService.create<DocumentPreviewComponent>({
      nzTitle: 'Lihat Dokumen',
      nzContent: DocumentPreviewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
      nzStyle: { top: '20px' },
    });

    let instance = modal.getContentComponent();
    instance.isLoading = true;
    instance.download$ = this.rsoService.previewAsync(entity.id);

    instance.download$.subscribe({
      next: (data) => {
        instance.blob = data;
        instance.isLoading = false;
      },
      error: () => {
        instance.isLoading = false;
      },
    });
  }

  showAssignAuditDateModal(entity: Rso, isReadonly: boolean): void {
    let modal = this.modalService.create<RsoAssignAuditDateFormComponent>({
      nzTitle: `Form Penentuan Tanggal Presentasi`,
      nzContent: RsoAssignAuditDateFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.isReadonly = isReadonly;
    instance.assignAuditDate
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.rsoService
            .assignAuditDateAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Penentuan tanggal presentasi berhasil disimpan.'
          );
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showUploadPresentationReport(entity: Rso): void {
    let modal =
      this.modalService.create<RsoUploadPresentationReportFormComponent>({
        nzTitle: `Form Unggah Berita Acara Presentasi Company Profile`,
        nzContent: RsoUploadPresentationReportFormComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzFooter: null,
      });

    let instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.uploadPresentationReport
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.rsoService
            .uploadPresentationReportAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Unggah Berita Acara Presentasi Company Profile berhasil disimpan.'
          );
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  openNoteSidebar(entityId: any): void {
    this.selectedEntityId = entityId;
    this.isSidebarVisible = true;
  }

  closeNoteSidebar(): void {
    this.isSidebarVisible = false;
  }

  catchError = (error: any): Observable<any> => {
    let message = error.error?.detail || 'Penyimpanan gagal.';
    this.notification.error(null, message);
    return of(null);
  };
}
