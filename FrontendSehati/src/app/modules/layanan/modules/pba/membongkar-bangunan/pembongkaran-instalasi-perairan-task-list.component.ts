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
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { PembongkaranInstalasiPerairanViewComponent } from './pembongkaran-instalasi-perairan-view.component';
import { PembongkaranInstalasiPerairan } from '@app/core/models/gen/pembongkaranInstalasiPerairan';
import { PembongkaranInstalasiPerairanDocumentType } from '@app/core/models/gen/pembongkaranInstalasiPerairanDocumentType';
import { PembongkaranInstalasiPerairanService } from '@app/core/services/sehati/pembongkaranInstalasiPerairan.service';
import { PembongkaranInstalasiPerairanTask } from '@app/core/models/gen/pembongkaranInstalasiPerairanTask';
import { PembongkaranInstalasiPerairanEvaluatorFormComponent } from './pembongkaran-instalasi-perairan-evaluator-form.component';
import { PembongkaranInstalasiPerairanStatus } from '@app/core/models/gen/pembongkaranInstalasiPerairanStatus';
import { PermitExpiredDetailedFormComponent } from '@app/modules/shared-layanan/components/permit-expired-detailed-form/permit-expired-detailed-form.component';
import { LayananType } from '@app/core/models/gen/layananType';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';

@Component({
  selector: 'app-pembongkaran-instalasi-perairan-task-list',
  templateUrl: './pembongkaran-instalasi-perairan-task-list.component.html',
  styleUrls: ['./pembongkaran-instalasi-perairan-task-list.component.less'],
})
export class PembongkaranInstalasiPerairanTaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PembongkaranInstalasiPerairan[] = [];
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

  documents: Partial<DocumentUploadConfiguration<PembongkaranInstalasiPerairanDocumentType>>[] = [];

  task: string;

  SehatiRole = SehatiRole;
  PembongkaranInstalasiPerairanTask = PembongkaranInstalasiPerairanTask;
  PembongkaranInstalasiPerairanStatus = PembongkaranInstalasiPerairanStatus;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  serviceSehatiUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: PembongkaranInstalasiPerairanService,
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
      case PembongkaranInstalasiPerairanTask.EvaluatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Evaluator';
        break;
      case PembongkaranInstalasiPerairanTask.CoordinatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kordinator';
        break;
      case PembongkaranInstalasiPerairanTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kepala Sub Direktorat';
        break;
      case PembongkaranInstalasiPerairanTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Direktur';
        break;
      case PembongkaranInstalasiPerairanTask.KabagHukumApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kabag Hukum';
        break;
      case PembongkaranInstalasiPerairanTask.SesditApproval:
        title = 'Verifikasi Sekretaris Direktorat';
        this.query.queryType = 'task';
        break;
      case PembongkaranInstalasiPerairanTask.DirjenApproval:
        title = 'Persetujuan Dirjen';
        this.query.queryType = 'task';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' Izin Membongkar Bangunan dan atau Instalasi');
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

    let fetch$: Observable<PaginatedResult<PembongkaranInstalasiPerairan>>;

    switch (this.task) {
      case PembongkaranInstalasiPerairanTask.EvaluatorApproval:
        fetch$ = this.permitService.getAllEvaluatorApprovalTasksAsync(query);
        break;
      case PembongkaranInstalasiPerairanTask.CoordinatorApproval:
        fetch$ = this.permitService.getAllCoordinatorApprovalTasksAsync(query);
        break;
      case PembongkaranInstalasiPerairanTask.KasubditApproval:
        fetch$ = this.permitService.getAllKasubditApprovalTasksAsync(query);
        break;
      case PembongkaranInstalasiPerairanTask.DirekturApproval:
        fetch$ = this.permitService.getAllDirekturApprovalTasksAsync(query);
        break;
      case PembongkaranInstalasiPerairanTask.KabagHukumApproval:
        fetch$ = this.permitService.getAllKabagHukumApprovalTasksAsync(query);
        break;
      case PembongkaranInstalasiPerairanTask.SesditApproval:
        fetch$ = this.permitService.getAllSesditApprovalTasksAsync(query);
        break;
      case PembongkaranInstalasiPerairanTask.DirjenApproval:
        fetch$ = this.permitService.getAllDirjenApprovalTasksAsync(query);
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

  view(entity: PembongkaranInstalasiPerairan): void {
    let modal = this.modalService.create<PembongkaranInstalasiPerairanViewComponent>({
      nzTitle: 'Lihat Izin Membongkar Bangunan dan atau Instalasi',
      nzContent: PembongkaranInstalasiPerairanViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().permitId = entity.id;
  }

  showApprovalModal(entity: PembongkaranInstalasiPerairan): void {
    let title: string;
    let approvalAction: number = ApprovalAction.None;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;

    switch (this.task) {
      case PembongkaranInstalasiPerairanTask.EvaluatorApproval:
        title = 'Verifikasi Evaluator';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approveEvaluatorAsync(id, model);
        break;
      case PembongkaranInstalasiPerairanTask.CoordinatorApproval:
        title = 'Verifikasi Kordinator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveCoordinatorAsync(id, model);
        break;
      case PembongkaranInstalasiPerairanTask.KasubditApproval:
        title = 'Verifikasi Kepala Sub Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKasubditAsync(id, model);
        break;
      case PembongkaranInstalasiPerairanTask.DirekturApproval:
        title = 'Verifikasi Direktur';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveDirekturAsync(id, model);
        break;
      case PembongkaranInstalasiPerairanTask.KabagHukumApproval:
        title = 'Verifikasi Kabag Hukum';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKabagHukumAsync(id, model);
        break;
      case PembongkaranInstalasiPerairanTask.SesditApproval:
        title = 'Verifikasi Sekretaris Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveSesditAsync(id, model);
        break;
      case PembongkaranInstalasiPerairanTask.DirjenApproval:
        title = 'Persetujuan Dirjen';
        approvalAction = ApprovalAction.Return | ApprovalAction.Passphrase;
        approveFn$ = (id, model) => this.permitService.approveAsync(id, model);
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

  showEvaluatorFormModal(entity: PembongkaranInstalasiPerairan): void {
    let modal = this.modalService.create<PembongkaranInstalasiPerairanEvaluatorFormComponent>({
      nzTitle: 'Form Evaluator',
      nzContent: PembongkaranInstalasiPerairanEvaluatorFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.isSubmitting = this.isSubmitting;
    instance.onSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          return this.permitService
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

  showPermitExpiredMonthsModal(entity: PembongkaranInstalasiPerairan): void {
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
    instance.permitExpiredFn = this.permitService.updateExpiredDurationAsync.bind(
      this.permitService,
    );
    instance.closeModalFn = (isSubmit?: boolean) => {
      modal.close();

      if (isSubmit) {
        this.fetch(this.query);
      }
    };
  }

  showPreviewModal(entity: PembongkaranInstalasiPerairan): void {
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
    instance.download$ = this.permitService.previewAsync(entity.id);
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

  showProgressTrackerStatusModal(entity: PembongkaranInstalasiPerairan): void {
    let layananType = LayananType.PembongkaranInstalasiPerairan;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap((config) => config.statuses).concat([777, 888, 999]);

    this.permitService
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
