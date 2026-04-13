import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { PerpanjanganPengembanganTuks } from '@app/core/models/gen/perpanjanganPengembanganTuks';
import { PerpanjanganPengembanganTuksStatus } from '@app/core/models/gen/perpanjanganPengembanganTuksStatus';
import { PerpanjanganPengembanganTuksTask } from '@app/core/models/gen/perpanjanganPengembanganTuksTask';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { PerpanjanganPengembanganTuksService } from '@app/core/services/sehati/perpanjanganPengembanganTuks.service';
import { SharedService } from '@app/core/services/shared.service';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { ApproveTaskComponent } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { PermitAdditionalProvisionsFormComponent } from '@app/modules/shared-layanan/components/permit-additional-provisions-form/permit-additional-provisions-form.component';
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
import { PerpanjanganPengembanganTuksViewComponent } from './perpanjangan-pengembangan-tuks-view.component';
import { getLayananApprovalMessage } from '@app/core/models/layanan.message';
import { LayananType } from '@app/core/models/gen/layananType';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-perpanjangan-pengembangan-tuks-task-list',
  templateUrl: './perpanjangan-pengembangan-tuks-task-list.component.html',
  styleUrls: ['./perpanjangan-pengembangan-tuks-task-list.component.less'],
})
export class PerpanjanganPengembanganTuksTaskListComponent
  implements OnInit, OnDestroy
{
  destroyed$: Subject<void> = new Subject();

  entities: PerpanjanganPengembanganTuks[] = [];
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

  task: string;
  LayananType = LayananType;

  SehatiRole = SehatiRole;
  PerpanjanganPengembanganTuksTask = PerpanjanganPengembanganTuksTask;
  PerpanjanganPengembanganTuksStatus = PerpanjanganPengembanganTuksStatus;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  serviceSehatiUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: PerpanjanganPengembanganTuksService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService
  ) {}

  ngOnInit(): void {
    this.task = this.route.snapshot.data.task;
    let title = '';

    switch (this.task) {
      case PerpanjanganPengembanganTuksTask.EvaluatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Evaluator';
        break;
      case PerpanjanganPengembanganTuksTask.CoordinatorApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Koordinator';
        break;
      case PerpanjanganPengembanganTuksTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kepala Sub Direktorat';
        break;
      case PerpanjanganPengembanganTuksTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Direktur';
        break;
      case PerpanjanganPengembanganTuksTask.KabagHukumApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kabag Hukum';
        break;
      case PerpanjanganPengembanganTuksTask.DirjenApproval:
        title = 'Persetujuan Dirjen';
        this.query.queryType = 'task';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' Perpanjangan Pengembangan Tuks');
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

    let fetch$: Observable<PaginatedResult<PerpanjanganPengembanganTuks>>;

    switch (this.task) {
      case PerpanjanganPengembanganTuksTask.EvaluatorApproval:
        fetch$ = this.permitService.getAllEvaluatorApprovalTasksAsync(query);
        break;
      case PerpanjanganPengembanganTuksTask.CoordinatorApproval:
        fetch$ = this.permitService.getAllCoordinatorApprovalTasksAsync(query);
        break;
      case PerpanjanganPengembanganTuksTask.KasubditApproval:
        fetch$ = this.permitService.getAllKasubditApprovalTasksAsync(query);
        break;
      case PerpanjanganPengembanganTuksTask.DirekturApproval:
        fetch$ = this.permitService.getAllDirekturApprovalTasksAsync(query);
        break;
      case PerpanjanganPengembanganTuksTask.KabagHukumApproval:
        fetch$ = this.permitService.getAllKabagHukumApprovalTasksAsync(query);
        break;
      case PerpanjanganPengembanganTuksTask.DirjenApproval:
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

  showProgressTrackerStatusModal(entity: PerpanjanganPengembanganTuks): void {
    let layananType = LayananType.PerpanjanganPembangunanTuks;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap(config => config.statuses).concat([777, 888, 999]);

    this.permitService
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

  view(entity: PerpanjanganPengembanganTuks): void {
    let modal =
      this.modalService.create<PerpanjanganPengembanganTuksViewComponent>({
        nzTitle: 'Lihat Perpanjangan Pengembangan Tuks',
        nzContent: PerpanjanganPengembanganTuksViewComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzWidth: '75%',
      });

    modal.getContentComponent().permitId = entity.id;
  }

  showApprovalModal(entity: PerpanjanganPengembanganTuks): void {
    let title: string;
    let approvalAction: number = ApprovalAction.None;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;
    let approvalTask: ApproveTaskDto;

    switch (this.task) {
      case PerpanjanganPengembanganTuksTask.EvaluatorApproval:
        title = 'Evaluator';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approveEvaluatorAsync(id, model);
        break;
      case PerpanjanganPengembanganTuksTask.CoordinatorApproval:
        title = 'Koordinator';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveCoordinatorAsync(id, model);
        break;
      case PerpanjanganPengembanganTuksTask.KasubditApproval:
        title = 'Kepala Sub Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKasubditAsync(id, model);
        break;
      case PerpanjanganPengembanganTuksTask.DirekturApproval:
        title = 'Direktur';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveDirekturAsync(id, model);
        break;
      case PerpanjanganPengembanganTuksTask.KabagHukumApproval:
        title = 'Kabag Hukum';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKabagHukumAsync(id, model);
        break;
      case PerpanjanganPengembanganTuksTask.DirjenApproval:
        title = 'Direktur Jenderal';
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

  showPreviewModal(entity: PerpanjanganPengembanganTuks): void {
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

  showPermitAdditionalProvisionsModal(
    entity: PerpanjanganPengembanganTuks
  ): void {
    let modal =
      this.modalService.create<PermitAdditionalProvisionsFormComponent>({
        nzTitle: `Form Ketentuan Lainnya`,
        nzContent: PermitAdditionalProvisionsFormComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzFooter: null,
      });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.additionalProvisions = entity.additionalProvisions;
    instance.additionalProvisionsFn =
      this.permitService.updateAdditionalProvisionsAsync.bind(
        this.permitService
      );
    instance.closeModalFn = () => {
      this.fetch(this.query);
      modal.close();
    };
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
