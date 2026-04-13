import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { SharedService } from '@app/core/services/shared.service';
import { ApproveTaskComponent } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { Observable, Subject, catchError, filter, mergeMap, of, takeUntil, tap } from 'rxjs';
import { Salvage } from '@app/core/models/gen/salvage';
import { SalvageViewComponent } from './salvage-view.component';
import { SalvageTask } from '@app/core/models/gen/salvageTask';
import { SalvageService } from '@app/core/services/sehati/salvage.service';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { SalvageDocumentType } from '@app/core/models/gen/salvageDocumentType';
import { SalvageEvaluatorFormComponent } from './salvage-evaluator-form.component';
import { SalvageStatus } from '@app/core/models/gen/salvageStatus';
import { PermitExpiredDetailedFormComponent } from '@app/modules/shared-layanan/components/permit-expired-detailed-form/permit-expired-detailed-form.component';
import { LayananType } from '@app/core/models/gen/layananType';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';

@Component({
  selector: 'app-salvage-task-list',
  templateUrl: './salvage-task-list.component.html',
  styleUrls: ['./salvage-task-list.component.less'],
})
export class SalvageTaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: Salvage[] = [];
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

  documents: Partial<DocumentUploadConfiguration<SalvageDocumentType>>[] = [];

  task: string;

  SehatiRole = SehatiRole;
  SalvageTask = SalvageTask;
  SalvageStatus = SalvageStatus;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.salvageService.getAllNotesAsync.bind(this.salvageService);
  createNoteFn = this.salvageService.createNoteAsync.bind(this.salvageService);

  serviceSehatiUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private salvageService: SalvageService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService,
  ) {}

  ngOnInit(): void {
    this.task = this.route.snapshot.data.task;
    let title = '';

    switch (this.task) {
      case SalvageTask.EvaluatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Evaluator';
        break;
      case SalvageTask.CoordinatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Koordinator';
        break;
      case SalvageTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kepala Sub Direktorat';
        break;
      case SalvageTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Persetujuan Direktur';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' Sertifikat Standar Salvage dan Pekerjaan Bawah Air');
    this.setQueryParamsListener();
    this.serviceSehatiUrl = this.environmentService.getServiceSehatiUrl();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams.pipe(takeUntil(this.destroyed$)).subscribe((params) => {
      let { page, perPage, keywords, sort, queryType, state, ...rest } = params;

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

    let fetch$: Observable<PaginatedResult<Salvage>>;

    switch (this.task) {
      case SalvageTask.EvaluatorApproval:
        fetch$ = this.salvageService.getAllEvaluatorApprovalTasksAsync(query);
        break;
      case SalvageTask.CoordinatorApproval:
        fetch$ = this.salvageService.getAllCoordinatorApprovalTasksAsync(query);
        break;
      case SalvageTask.KasubditApproval:
        fetch$ = this.salvageService.getAllKasubditApprovalTasksAsync(query);
        break;
      case SalvageTask.DirekturApproval:
        fetch$ = this.salvageService.getAllDirekturApprovalTasksAsync(query);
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

  view(entity: Salvage): void {
    let modal = this.modalService.create<SalvageViewComponent>({
      nzTitle: 'Lihat Salvage dan Pekerjaan Bawah Air',
      nzContent: SalvageViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().salvageId = entity.id;
  }

  showApprovalModal(entity: Salvage): void {
    let title: string;
    let approvalAction: number = ApprovalAction.None;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;

    switch (this.task) {
      case SalvageTask.EvaluatorApproval:
        title = 'Verifikasi Evaluator';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.salvageService.approveEvaluatorAsync(id, model);
        break;
      case SalvageTask.CoordinatorApproval:
        title = 'Verifikasi Koordinator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.salvageService.approveCoordinatorAsync(id, model);
        break;
      case SalvageTask.KasubditApproval:
        title = 'Verifikasi Kepala Sub Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.salvageService.approveKasubditAsync(id, model);
        break;
      case SalvageTask.DirekturApproval:
        title = 'Persetujuan Direktur';
        approvalAction = ApprovalAction.Return | ApprovalAction.Passphrase;
        approveFn$ = (id, model) => this.salvageService.approveAsync(id, model);
        break;
      default:
        break;
    }

    let modal = this.modalService.create<ApproveTaskComponent>({
      nzTitle: `Form Persetujuan ${title}`,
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
        filter((model) => model !== null),
        mergeMap((model) =>
          approveFn$(entity.id, model).pipe(
            catchError((err) => {
              instance.isSubmitting = false;
              return this.catchError(err);
            }),
          ),
        ),
        filter((res) => res !== null),
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Persetujuan berhasil disimpan.');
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

  showEvaluatorFormModal(entity: Salvage): void {
    let modal = this.modalService.create<SalvageEvaluatorFormComponent>({
      nzTitle: 'Form Evaluator',
      nzContent: SalvageEvaluatorFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.salvageId = entity.id;
    instance.isSubmitting = this.isSubmitting;
    instance.onSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          return this.salvageService
            .updateEvaluatorFormAsync(entity.id, model)
            .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null),
      )
      .subscribe({
        next: () => {
          this.notification.success(null, 'Data Evaluator berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showPermitExpiredMonthsModal(entity: Salvage): void {
    let modal = this.modalService.create<PermitExpiredDetailedFormComponent>({
      nzTitle: `Waktu Berlaku Izin`,
      nzContent: PermitExpiredDetailedFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.permitExpiredMonths = entity.permitExpiredMonths;
    instance.permitExpiredDays = entity.permitExpiredDays;
    instance.permitExpiredWeeks = entity.permitExpiredWeeks;
    instance.permitExpiredFn = this.salvageService.updateExpiredDurationAsync.bind(
      this.salvageService,
    );
    instance.closeModalFn = (isSubmit?: boolean) => {
      modal.close();

      if (isSubmit) {
        this.fetch(this.query);
      }
    };
  }

  showPreviewModal(entity: Salvage): void {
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
    instance.download$ = this.salvageService.previewAsync(entity.id);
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

  showProgressTrackerStatusModal(entity: Salvage): void {
    let layananType = LayananType.Salvage;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap((config) => config.statuses).concat([777, 888, 999]);

    this.salvageService
      .getLastTransactionAsync(entity.id, { st: statuses })
      .subscribe((transaction) => {
        let modal = this.modalService.create<TransactionTimelineComponent>({
          nzTitle: 'Status',
          nzContent: TransactionTimelineComponent,
          nzViewContainerRef: this.viewContainerRef,
          nzFooter: null,
          nzWidth: '30%',
          nzStyle: { top: '20px' },
        });

        let instance = modal.getContentComponent();
        instance.layananType = layananType;
        instance.lastTransaction = transaction ?? { status: null };
      });
  }
}
