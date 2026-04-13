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
import { DatePickerFormComponent } from '@app/modules/shared-layanan/components/date-picker/date-picker-form.component';
import { KerjaKerukReklamasi } from '@app/core/models/gen/kerjaKerukReklamasi';
import { KerjaKerukReklamasiDocumentType } from '@app/core/models/gen/kerjaKerukReklamasiDocumentType';
import { PerpanjanganKerukDanReklamasikViewComponent } from './perpanjangan-keruk-dan-reklamasi-view.component';
import { PerpanjanganKerukDanReklamasiConsiderationFormComponent } from './perpanjangan-keruk-dan-reklamasi-consideration-form.component';
import { PerpanjanganKerjaKerukReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaKerukReklamasi.service';
import { PerpanjanganKerjaKerukReklamasiTask } from '@app/core/models/gen/perpanjanganKerjaKerukReklamasiTask';
import { KerjaKerukReklamasiStatus } from '@app/core/models/gen/kerjaKerukReklamasiStatus';
import { PermitExpiredDetailedFormComponent } from '@app/modules/shared-layanan/components/permit-expired-detailed-form/permit-expired-detailed-form.component';
import { LayananType } from '@app/core/models/gen/layananType';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';

@Component({
  selector: 'app-perpanjangan-keruk-dan-reklamasi-task-list',
  templateUrl: './perpanjangan-keruk-dan-reklamasi-task-list.component.html',
  styleUrls: ['./perpanjangan-keruk-dan-reklamasi-task-list.component.less'],
})
export class PerpanjanganKerukDanReklamasiTaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: KerjaKerukReklamasi[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  documents: Partial<DocumentUploadConfiguration<KerjaKerukReklamasiDocumentType>>[] = [];

  defaultSort: string = 'id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;

  task: string;

  SehatiRole = SehatiRole;
  PerpanjanganKerjaKerukReklamasiTask = PerpanjanganKerjaKerukReklamasiTask;
  KerjaKerukReklamasiStatus = KerjaKerukReklamasiStatus;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  serviceSehatiUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: PerpanjanganKerjaKerukReklamasiService,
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
      case PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate:
        this.query.queryType = 'task';
        title = 'Penentuan Tanggal Peninjauan';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Evaluator';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.CoordinatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kordinator';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kepala Sub Direktorat';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Direktur';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KabagHukumApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kabag Hukum';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.SesditApproval:
        title = 'Verifikasi Sekretaris Direktorat';
        this.query.queryType = 'task';
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirjenApproval:
        title = 'Persetujuan Dirjen';
        this.query.queryType = 'task';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' Perpanjangan Kerja Keruk dan Reklamasi');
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

    let fetch$: Observable<PaginatedResult<KerjaKerukReklamasi>>;

    switch (this.task) {
      case PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate:
        fetch$ = this.permitService.getAllAssignAuditDateTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
        fetch$ = this.permitService.getAllEvaluatorApprovalTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.CoordinatorApproval:
        fetch$ = this.permitService.getAllCoordinatorApprovalTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KasubditApproval:
        fetch$ = this.permitService.getAllKasubditApprovalTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirekturApproval:
        fetch$ = this.permitService.getAllDirekturApprovalTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KabagHukumApproval:
        fetch$ = this.permitService.getAllKabagHukumApprovalTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.SesditApproval:
        fetch$ = this.permitService.getAllSesditApprovalTasksAsync(query);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirjenApproval:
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

  view(entity: KerjaKerukReklamasi): void {
    let modal = this.modalService.create<PerpanjanganKerukDanReklamasikViewComponent>({
      nzTitle: 'Lihat Perpanjangan Kerja Keruk dan Reklamasi',
      nzContent: PerpanjanganKerukDanReklamasikViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().permitId = entity.id;
  }

  showAuditDateModal(entity: KerjaKerukReklamasi): void {
    let modal = this.modalService.create<DatePickerFormComponent>({
      nzTitle: 'Pelaksanaan Audit',
      nzContent: DatePickerFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.date = entity.auditDate;
    instance.dateSave
      .pipe(
        takeUntil(this.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .assignAuditDateAsync(entity.id, { date: model })
            .pipe(catchError(this.catchError)),
        ),
        filter((res) => res !== null),
      )
      .subscribe({
        next: () => {
          this.notification.success(null, 'Tanggal audit berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showConsiderationModal(entity: KerjaKerukReklamasi): void {
    let modal = this.modalService.create<PerpanjanganKerukDanReklamasiConsiderationFormComponent>({
      nzTitle: 'Informasi Sertifikat Standar',
      nzContent: PerpanjanganKerukDanReklamasiConsiderationFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.evaluatorForm = entity;
    instance.isSubmitting = this.isSubmitting;
    instance.considerationSave
      .pipe(
        takeUntil(this.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .updateEvaluatorFormAsync(entity.id, model)
            .pipe(catchError(this.catchError)),
        ),
        filter((res) => res !== null),
      )
      .subscribe({
        next: () => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showApprovalModal(entity: KerjaKerukReklamasi): void {
    let title: string;
    let approvalAction: number = ApprovalAction.None;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;

    switch (this.task) {
      case PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate:
        title = 'Penentuan Tanggal Peninjauan';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approveAuditDateAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
        title = 'Verifikasi Evaluator';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approveEvaluatorAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.CoordinatorApproval:
        title = 'Verifikasi Koordinator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveCoordinatorAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KasubditApproval:
        title = 'Verifikasi Kepala Sub Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKasubditAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirekturApproval:
        title = 'Verifikasi Direktur';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveDirekturAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.KabagHukumApproval:
        title = 'Verifikasi Kabag Hukum';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKabagHukumAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.SesditApproval:
        title = 'Verifikasi Sekretaris Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveSesditAsync(id, model);
        break;
      case PerpanjanganKerjaKerukReklamasiTask.DirjenApproval:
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

  showPermitExpiredMonthsModal(entity: KerjaKerukReklamasi): void {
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

  showPreviewModal(entity: KerjaKerukReklamasi): void {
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

  showProgressTrackerStatusModal(entity: KerjaKerukReklamasi): void {
    let layananType = LayananType.PerpanjanganKerjaKerukReklamasi;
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
