import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { PemanfaatanGarisPantaiDocumentType } from '@app/core/models/gen/pemanfaatanGarisPantaiDocumentType';
import { PemanfaatanGarisPantaiStatus } from '@app/core/models/gen/pemanfaatanGarisPantaiStatus';
import { PemanfaatanGarisPantaiTask } from '@app/core/models/gen/pemanfaatanGarisPantaiTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { SharedService } from '@app/core/services/shared.service';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { ApproveTaskComponent } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { Observable, Subject, catchError, debounceTime, filter, mergeMap, of, takeUntil, tap } from 'rxjs';
import { PemanfaatanGarisPantaiViewComponent } from './pemanfaatan-garis-pantai-view.component';
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { getLayananApprovalMessage } from '@app/core/models/layanan.message';
import { LayananType } from '@app/core/models/gen/layananType';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-task-list',
  templateUrl: './pemanfaatan-garis-pantai-task-list.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-task-list.component.less'],
})
export class PemanfaatanGarisPantaiTaskListComponent
  implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PemanfaatanGarisPantai[] = [];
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
  PemanfaatanGarisPantaiTask = PemanfaatanGarisPantaiTask;
  PemanfaatanGarisPantaiStatus = PemanfaatanGarisPantaiStatus;
  PemanfaatanGarisPantaiDocumentType = PemanfaatanGarisPantaiDocumentType;

  serviceSehatiUrl: string;

  getAllNoteFn = this.pemanfaatanGarisPantaiService.getAllNotesAsync.bind(
    this.pemanfaatanGarisPantaiService
  );
  createNoteFn = this.pemanfaatanGarisPantaiService.createNoteAsync.bind(
    this.pemanfaatanGarisPantaiService
  );
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pemanfaatanGarisPantaiService: PemanfaatanGarisPantaiService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService
  ) { }

  ngOnInit(): void {
    this.task = this.route.snapshot.data.task;

    switch (this.task) {
      case PemanfaatanGarisPantaiTask.PortAuthorityVerification:
        this.query.queryType = 'task';
        break;
      case PemanfaatanGarisPantaiTask.EvaluatorApproval:
        this.query.queryType = 'task';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    let title = '';

    switch (this.task) {
      case PemanfaatanGarisPantaiTask.PortAuthorityVerification:
        this.query.queryType = 'task';
        title = 'Verifikasi Penyelenggara Pelabuhan';
        break;
      case PemanfaatanGarisPantaiTask.EvaluatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Evaluator';
        break;
      case PemanfaatanGarisPantaiTask.CoordinatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Koordinator';
        break;
      case PemanfaatanGarisPantaiTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kasubdit';
        break;
      case PemanfaatanGarisPantaiTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Direktur';
        break;
      case PemanfaatanGarisPantaiTask.KabagHukumApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kabag Hukum';
        break;      
      case PemanfaatanGarisPantaiTask.DirjenApproval:
        this.query.queryType = 'task';
        title = 'Persetujuan Dirjen';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' Pemanfaatan Garis Pantai');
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

    let fetch$: Observable<PaginatedResult<PemanfaatanGarisPantai>>;

    switch (this.task) {
      case PemanfaatanGarisPantaiTask.PortAuthorityVerification:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllPortAuthorityVerificationTasksAsync(
            query
          );
        break;
      case PemanfaatanGarisPantaiTask.EvaluatorApproval:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllEvaluatorApprovalTasksAsync(
            query
          );
        break;
      case PemanfaatanGarisPantaiTask.CoordinatorApproval:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllCoordinatorApprovalTasksAsync(
            query
          );
        break;
      case PemanfaatanGarisPantaiTask.KasubditApproval:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllKasubditApprovalTasksAsync(
            query
          );
        break;
      case PemanfaatanGarisPantaiTask.DirekturApproval:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllDirekturApprovalTasksAsync(
            query
          );
        break;
      case PemanfaatanGarisPantaiTask.KabagHukumApproval:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllKabagHukumApprovalTasksAsync(
            query
          );
        break;      
      case PemanfaatanGarisPantaiTask.DirjenApproval:
        fetch$ =
          this.pemanfaatanGarisPantaiService.getAllDirjenApprovalTasksAsync(
            query
          );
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

  view(entity: PemanfaatanGarisPantai): void {
    let modal = this.modalService.create<PemanfaatanGarisPantaiViewComponent>({
      nzTitle: 'Lihat Pemanfaatan Garis Pantai',
      nzContent: PemanfaatanGarisPantaiViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
      nzFooter: null,
    });

    const instance = modal.getContentComponent();
    instance.permitId = entity.id;
  }

  showProgressTrackerStatusModal(entity: PemanfaatanGarisPantai): void {
    let layananType = LayananType.PemanfaatanGarisPantai;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap(config => config.statuses).concat([777, 888, 999]);

    this.pemanfaatanGarisPantaiService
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

  showApprovalModal(entity: PemanfaatanGarisPantai): void {
    let title: string;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;
    let approvalAction: number = ApprovalAction.None;
    let approvalTask: ApproveTaskDto;

    switch (this.task) {
      case PemanfaatanGarisPantaiTask.PortAuthorityVerification:
        title = 'Form Persetujuan Verifikasi Penyelenggara Pelabuhan';
        approvalAction = ApprovalAction.Revise;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveVerificationPortAuthorityAsync(
            id,
            model
          );
        break;
      case PemanfaatanGarisPantaiTask.EvaluatorApproval:
        title = 'Form Verifikasi Evaluator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveEvaluatorAsync(id, model);
        break;
      case PemanfaatanGarisPantaiTask.CoordinatorApproval:
        title = 'Form Verifikasi Koordinator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveCoordinatorAsync(id, model);
        break;
      case PemanfaatanGarisPantaiTask.KasubditApproval:
        title = 'Form Verifikasi Kasubdit';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveKasubditAsync(id, model);
        break;
      case PemanfaatanGarisPantaiTask.DirekturApproval:
        title = 'Form Verifikasi Direktur';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveDirekturAsync(id, model);
        break;
      case PemanfaatanGarisPantaiTask.KabagHukumApproval:
        title = 'Form Verifikasi Kabag Hukum';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveKabagHukumAsync(id, model);
        break;     
      case PemanfaatanGarisPantaiTask.DirjenApproval:
        title = 'Form Persetujuan Dirjen';
        approvalAction = ApprovalAction.Return | ApprovalAction.Passphrase;
        approveFn$ = (id, model) =>
          this.pemanfaatanGarisPantaiService.approveAsync(id, model);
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

  showPreviewModal(entity: PemanfaatanGarisPantai): void {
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
    instance.download$ = this.pemanfaatanGarisPantaiService.previewAsync(
      entity.id
    );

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
