import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { BeritaAcaraPenyesuaianTersus } from '@app/core/models/gen/beritaAcaraPenyesuaianTersus';
import { BeritaAcaraPenyesuaianTersusDocumentType } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusDocumentType';
import { BeritaAcaraPenyesuaianTersusStatus } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusStatus';
import { BeritaAcaraPenyesuaianTersusTask } from '@app/core/models/gen/beritaAcaraPenyesuaianTersusTask';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { BeritaAcaraPenyesuaianTersusService } from '@app/core/services/sehati/beritaAcaraPenyesuaianTersus.service';
import { SharedService } from '@app/core/services/shared.service';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { ApproveTaskComponent } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { DatePickerFormComponent } from '@app/modules/shared-layanan/components/date-picker/date-picker-form.component';
import { DocumentPreviewComponent } from '@app/shared/components/document-preview/document-preview.component';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { Observable, Subject, catchError, debounceTime, filter, mergeMap, of, takeUntil, tap } from 'rxjs';
import { TersusNavigationDistrictFormComponent } from '../../components/tersus-navigation-district-form.component';
import { TersusPortAuthorityFormComponent } from '../../components/tersus-port-authority-form.component';
import { BeritaAcaraPenyesuaianTersusAuditorFormComponent } from './berita-acara-penyesuaian-tersus-auditor-form.component';
import { BeritaAcaraPenyesuaianTersusConclusionFormComponent } from './berita-acara-penyesuaian-tersus-conclusion-form.component';
import { BeritaAcaraPenyesuaianTersusViewComponent } from './berita-acara-penyesuaian-tersus-view.component';
import { ChecklistViewComponent } from "@app/modules/shared-layanan/components/checklist/checklist-view.component";
import { LayananType } from "@app/core/models/gen/layananType";
import { getLayananApprovalMessage } from '@app/core/models/layanan.message';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';
import { getAllTersusDocumentTypesForPenyesuaian } from '@app/modules/layanan/configs/tersus/tersus-document.config';

@Component({
  selector: 'app-berita-acara-penyesuaian-tersus-task-list',
  templateUrl: './berita-acara-penyesuaian-tersus-task-list.component.html',
  styleUrls: ['./berita-acara-penyesuaian-tersus-task-list.component.less'],
})
export class BeritaAcaraPenyesuaianTersusTaskListComponent
  implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: BeritaAcaraPenyesuaianTersus[] = [];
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
  BeritaAcaraPenyesuaianTersusTask = BeritaAcaraPenyesuaianTersusTask;
  BeritaAcaraPenyesuaianTersusStatus = BeritaAcaraPenyesuaianTersusStatus;
  BeritaAcaraPenyesuaianTersusDocumentType =
    BeritaAcaraPenyesuaianTersusDocumentType;

  serviceSehatiUrl: string;

  getAllNoteFn = this.baService.getAllNotesAsync.bind(this.baService);
  createNoteFn = this.baService.createNoteAsync.bind(this.baService);
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private baService: BeritaAcaraPenyesuaianTersusService,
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
      case BeritaAcaraPenyesuaianTersusTask.AssignAuditDate:
        this.query.queryType = 'task';
        title = 'Penentuan Tanggal Peninjauan';
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification:
        this.query.queryType = 'task';
        title = 'Verifikasi Penyelenggara Pelabuhan';
        break;
      case BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification:
        this.query.queryType = 'task';
        title = 'Verifikasi Distrik Navigasi';
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityApproval:
        this.query.queryType = 'task';
        title = 'Persetujuan Final';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' Berita Acara Penyesuaian Pengoperasian Tersus');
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

    let fetch$: Observable<PaginatedResult<BeritaAcaraPenyesuaianTersus>>;

    switch (this.task) {
      case BeritaAcaraPenyesuaianTersusTask.AssignAuditDate:
        fetch$ = this.baService.getAllAssignAuditDateTasksAsync(query);
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification:
        fetch$ =
          this.baService.getAllPortAuthorityVerificationTasksAsync(query);
        break;
      case BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification:
        fetch$ =
          this.baService.getAllNavigationDistrictVerificationTasksAsync(query);
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityApproval:
        fetch$ = this.baService.getAllPortAuthorityApprovalTasksAsync(query);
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

  view(entity: BeritaAcaraPenyesuaianTersus): void {
    let modal =
      this.modalService.create<BeritaAcaraPenyesuaianTersusViewComponent>({
        nzTitle: 'Lihat Berita Acara',
        nzContent: BeritaAcaraPenyesuaianTersusViewComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzWidth: '75%',
      });

    modal.getContentComponent().beritaAcaraId = entity.id;
  }

  showChecklistModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.BaPenyesuaianTersus;
    instance.getAllFn = this.baService.getAllChecklistsAsync.bind(this.baService);
  }

  showAuditDateModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let modal = this.modalService.create<DatePickerFormComponent>({
      nzTitle: 'Form Tanggal Peninjauan',
      nzContent: DatePickerFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.date = entity.auditDate;
    instance.dateSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.baService
            .assignAuditDateAsync(entity.id, { date: model })
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Tanggal Peninjauan berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showAuditorModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let modal =
      this.modalService.create<BeritaAcaraPenyesuaianTersusAuditorFormComponent>(
        {
          nzTitle: 'Form Tim Peninjauan Lapangan',
          nzContent: BeritaAcaraPenyesuaianTersusAuditorFormComponent,
          nzViewContainerRef: this.viewContainerRef,
          nzFooter: null,
          nzWidth: '50%',
        }
      );

    let instance = modal.getContentComponent();
    instance.baId = entity.id;
    instance.task = this.task;
    instance.updateAuditor
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          if (
            this.task ===
            BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification
          )
            return this.baService
              .updateAuditorPortAuthorityAsync(entity.id, model)
              .pipe(catchError(this.catchError));
          if (
            this.task ===
            BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification
          )
            return this.baService
              .updateAuditorNavigationDistrictAsync(entity.id, model)
              .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Tim Peninjauan Lapangan berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }
  showConclusionModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let modal =
      this.modalService.create<BeritaAcaraPenyesuaianTersusConclusionFormComponent>(
        {
          nzTitle: 'Form Hasil Peninjauan dan Evaluasi',
          nzContent: BeritaAcaraPenyesuaianTersusConclusionFormComponent,
          nzViewContainerRef: this.viewContainerRef,
          nzFooter: null,
          nzWidth: '50%',
        }
      );

    let instance = modal.getContentComponent();
    instance.baId = entity.id;
    instance.task = this.task;
    instance.updateConclusion
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          if (
            this.task ===
            BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification
          )
            return this.baService
              .updateConclusionPortAuthorityAsync(entity.id, model)
              .pipe(catchError(this.catchError));
          if (
            this.task ===
            BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification
          )
            return this.baService
              .updateConclusionNavigationDistrictAsync(entity.id, model)
              .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Hasil Peninjauan dan Evaluasi berhasil disimpan.'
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

  showPortAuthorityFormModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let modal = this.modalService.create<TersusPortAuthorityFormComponent>({
      nzTitle: 'Form Penyelenggara Pelabuhan',
      nzContent: TersusPortAuthorityFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
    });

    let instance = modal.getContentComponent();
    instance.tersusId = entity.fkTersusId;
    instance.tersusDocumentTypes = getAllTersusDocumentTypesForPenyesuaian(entity.category);
    instance.updatePortAuthorityForm
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          return this.baService
            .updateTersusPortAuthorityAsync(entity.id, model)
            .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Data Penyelenggara Pelabuhan berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showNavigationDistrictFacilityModal(
    entity: BeritaAcaraPenyesuaianTersus
  ): void {
    let modal = this.modalService.create<TersusNavigationDistrictFormComponent>(
      {
        nzTitle: 'Form Distrik Navigasi',
        nzContent: TersusNavigationDistrictFormComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzFooter: null,
        nzWidth: '80%',
      }
    );

    let instance = modal.getContentComponent();
    instance.tersudId = entity.fkTersusId;
    instance.updateNavigationDistrictForm
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          return this.baService
            .updateTersusNavigationDistrictAsync(entity.id, model)
            .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Fasilitas SBNP berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showApprovalModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let title: string;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;
    let approvalAction: number = ApprovalAction.None;
    let approvalTask: ApproveTaskDto;

    switch (this.task) {
      case BeritaAcaraPenyesuaianTersusTask.AssignAuditDate:
        title = 'Form Persetujuan Tanggal Peninjauan';
        approveFn$ = (id, model) => this.baService.approveAuditDateAsync(id, model);
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityVerification:
        title = 'Form Persetujuan Verifikasi Penyelenggara Pelabuhan';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.baService.approveVerificationPortAuthorityAsync(id, model);
        break;
      case BeritaAcaraPenyesuaianTersusTask.NavigationDistrictVerification:
        title = 'Form Persetujuan Verifikasi Distrik Navigasi';
        approveFn$ = (id, model) => this.baService.approveVerificationNavigationDistrictAsync(id, model);
        break;
      case BeritaAcaraPenyesuaianTersusTask.PortAuthorityApproval:
        title = 'Form Persetujuan Final Penyelenggara Pelabuhan';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject | ApprovalAction.Passphrase;
        approveFn$ = (id, model) => this.baService.approveAsync(id, model);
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

  showProgressTrackerStatusModal(entity: BeritaAcaraPenyesuaianTersus): void {
    let layananType = LayananType.BaPenyesuaianTersus;
    let configs = getLayananTransactionTimelineConfigs(layananType);
    let statuses = configs.flatMap(config => config.statuses).concat([777, 888, 999]);

    this.baService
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

  showPreviewModal(entity: BeritaAcaraPenyesuaianTersus): void {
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
    instance.download$ = this.baService.previewAsync(entity.id);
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
