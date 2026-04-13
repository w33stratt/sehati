import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { ApproveTaskDto } from '@app/core/models/gen/approveTaskDto';
import { PaginatedResult } from '@app/core/models/gen/paginatedResult';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakStatus } from '@app/core/models/gen/siukakStatus';
import { SiukakTask } from '@app/core/models/gen/siukakTask';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { saveAs } from 'file-saver';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { SharedService } from '@app/core/services/shared.service';
import { ApprovalAction } from '@app/modules/shared-layanan/components/approve-task/approve-task-configuration';
import { ApproveTaskComponent, CustomButtonLabel } from '@app/modules/shared-layanan/components/approve-task/approve-task.component';
import { StringDataFormComponent } from '@app/modules/shared-layanan/components/string-data/string-data-form.component';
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
import { SiukakAssignAuditDateFormComponent } from '../components/siukak-assign-audit-date-form.component';
import { SiukakViewComponent } from './siukak-view.component';
import { AssignEvaluatorFormComponent } from '@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component';
import { SiukakAuditorFormComponent } from '../components/siukak-auditor-form.component';
import { SiukakConclusionFormComponent } from '../components/siukak-conclusion-form.component';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { SiukakDocument } from '@app/core/models/gen/siukakDocument';
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { AuthService } from '@app/core/services/auth.service';
import { SiukakNcFormComponent } from '../components/siukak-nc-form.component';
import { SiukakInputFormNumberFormComponent } from '../components/siukak-input-form-number-form.component';
import { LayananType } from '@app/core/models/gen/layananType';
import { getLayananApprovalMessage } from '@app/core/models/layanan.message';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-siukak-task-list',
  templateUrl: './siukak-task-list.component.html',
  styleUrls: ['./siukak-task-list.component.less'],
})
export class SiukakTaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  documentMap: Map<number, Map<SiukakDocumentType, SiukakDocument>> = new Map();

  entities: Siukak[] = [];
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

  SiukakStatus = SiukakStatus;
  SehatiRole = SehatiRole;
  SiukakTask = SiukakTask;
  SiukakDocumentType = SiukakDocumentType;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  serviceSehatiUrl: string;
  isEvaluator$: Observable<boolean>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: SiukakService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.task = this.route.snapshot.data.task;
    let title = '';

    switch (this.task) {
      case SiukakTask.PtsaApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi PTSA';
        break;
      case SiukakTask.AssignEvaluator:
        this.query.queryType = 'task';
        title = 'Penentuan Auditor';
        break;
      case SiukakTask.AssignAuditDate:
        this.query.queryType = 'task';
        title = 'Penentuan Tanggal Audit';
        break;
      case SiukakTask.EvaluatorVerification:
        this.query.queryType = 'task';
        title = 'Verifikasi Auditor';
        break;
      case SiukakTask.KasiApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kasi';
        break;
      case SiukakTask.KasubditApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kasubdit';
        break;
      case SiukakTask.DirekturApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Direktur';
        break;
      case SiukakTask.KabagHukumApproval:
        this.query.queryType = 'task';
        title = 'Verifikasi Kabag Hukum';
        break;
      case SiukakTask.AssignPermitNumber:
        this.query.queryType = 'task';
        title = 'Penentuan Nomor Izin';
        break;
      case SiukakTask.DirjenApproval:
        title = 'Persetujuan Dirjen';
        this.query.queryType = 'task';
        break;
      case SiukakTask.DirjenSignature:
        title = 'Tanda Tangan Dirjen';
        this.query.queryType = 'task';
        break;
      case SiukakTask.Finalize:
        title = 'Finalisasi';
        this.query.queryType = 'task';
        break;
      default:
        this.query.queryType = 'list';
        break;
    }

    this.sharedService.setTitle(title + ' SIUKAK');
    this.setQueryParamsListener();
    this.serviceSehatiUrl = this.environmentService.getServiceSehatiUrl();

    this.isEvaluator$ = this.authService.isUserInRoles([
      SehatiRole.Administrator,
      SehatiRole.SiukakEvaluator,
    ]);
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

    let fetch$: Observable<PaginatedResult<Siukak>>;

    switch (this.task) {
      case SiukakTask.PtsaApproval:
        fetch$ = this.permitService.getAllPtsaApprovalTasksAsync(query);
        break;
      case SiukakTask.AssignEvaluator:
        fetch$ = this.permitService.getAllAssignEvaluatorTasksAsync(query);
        break;
      case SiukakTask.AssignAuditDate:
        fetch$ = this.permitService.getAllAssignAuditDateTasksAsync(query);
        break;
      case SiukakTask.EvaluatorVerification:
        fetch$ =
          this.permitService.getAllEvaluatorVerificationTasksAsync(query);
        break;
      case SiukakTask.KasiApproval:
        fetch$ = this.permitService.getAllKasiApprovalTasksAsync(query);
        break;
      case SiukakTask.KasubditApproval:
        fetch$ = this.permitService.getAllKasubditApprovalTasksAsync(query);
        break;
      case SiukakTask.DirekturApproval:
        fetch$ = this.permitService.getAllDirekturApprovalTasksAsync(query);
        break;
      case SiukakTask.KabagHukumApproval:
        fetch$ = this.permitService.getAllKabagHukumApprovalTasksAsync(query);
        break;
      case SiukakTask.AssignPermitNumber:
        fetch$ = this.permitService.getAllAssignPermitNumberTasksAsync(query);
        break;
      case SiukakTask.DirjenApproval:
        fetch$ = this.permitService.getAllDirjenApprovalTasksAsync(query);
        break;
      case SiukakTask.DirjenSignature:
        fetch$ = this.permitService.getAllDirjenSignatureTasksAsync(query);
        break;
      case SiukakTask.Finalize:
        fetch$ = this.permitService.getAllFinalizeTasksAsync(query);
        break;
    }

    fetch$.subscribe((data) => {
      this.entities = data.entities;
      this.totalEntities = data.count;
      this.isLoading = false;
      this.setDocumentMap(data.entities);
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

  view(entity: Siukak): void {
    let modal = this.modalService.create<SiukakViewComponent>({
      nzTitle: 'Lihat Siukak',
      nzContent: SiukakViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
      nzCancelText: null,
    });

    modal.getContentComponent().permitId = entity.id;
  }

  showAssignEvaluatorModal(entity: Siukak): void {
    let modal = this.modalService.create<AssignEvaluatorFormComponent>({
      nzTitle: `Form Penugasan Auditor`,
      nzContent: AssignEvaluatorFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.hasLeader = true;
    instance.evaluators = entity.evaluators;
    instance.assignEvaluator
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .assignEvaluatorAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Penugasan auditor berhasil disimpan.'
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

  showProgressTrackerStatusModal(entity: Siukak): void {
    let layananType = LayananType.Siukak;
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

  showAssignAuditDateModal(entity: Siukak): void {
    let modal = this.modalService.create<SiukakAssignAuditDateFormComponent>({
      nzTitle: `Form Penentuan Tanggal Audit`,
      nzContent: SiukakAssignAuditDateFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.assignAuditDate
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .assignAuditDateAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Penentuan tanggal audit berhasil disimpan.'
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

  showAssignPermitNumberModal(entity: Siukak): void {
    let modal = this.modalService.create<StringDataFormComponent>({
      nzTitle: `Form Penentuan Nomor Izin`,
      nzContent: StringDataFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.data = entity.permitNumber;
    instance.dataSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .assignPermitNumberAsync(entity.id, { permitNumber: model })
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Penentuan nomor izin berhasil disimpan.'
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

  showApprovalModal(entity: Siukak): void {
    let title: string;
    let approvalAction: number = ApprovalAction.None;
    let approveFn$: (id: number, model: ApproveTaskDto) => Observable<any>;
    let customButtonLabel: CustomButtonLabel;
    let approvalTask: ApproveTaskDto;

    switch (this.task) {
      case SiukakTask.PtsaApproval:
        title = 'PTSA';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approvePtsaAsync(id, model);
        break;
      case SiukakTask.AssignEvaluator:
        title = 'Penugasan Auditor';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approveAssignEvaluatorAsync(id, model);
        break;
      case SiukakTask.AssignAuditDate:
        title = 'Penentuan Tanggal Audit';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        approveFn$ = (id, model) => this.permitService.approveAuditDateAsync(id, model);
        break;
      case SiukakTask.EvaluatorVerification:
        title = 'Verifikasi Auditor';
        approvalAction = ApprovalAction.Revise | ApprovalAction.Reject;
        customButtonLabel = { approve: entity.isNc ? 'Kirim ke Pemohon' : 'Setujui' };
        approveFn$ = (id, model) => this.permitService.approveEvaluatorVerificationAsync(id, model);
        break;
      case SiukakTask.NCUpload:
        title = 'Unggah NC';
        customButtonLabel = { approve: 'Submit NC' };
        approveFn$ = (id, model) => this.permitService.approveNcUploadAsync(id, model);
        break;
      case SiukakTask.KasiApproval:
        title = 'Kasi';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKasiAsync(id, model);
        break;
      case SiukakTask.KasubditApproval:
        title = 'Kepala Sub Direktorat';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKasubditAsync(id, model);
        break;
      case SiukakTask.DirekturApproval:
        title = 'Direktur';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveDirekturAsync(id, model);
        break;
      case SiukakTask.KabagHukumApproval:
        title = 'Kabag Hukum';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveKabagHukumAsync(id, model);
        break;
      case SiukakTask.AssignPermitNumber:
        title = 'Penentuan Nomor Izin';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approvePermitNumberAsync(id, model);
        break;
      case SiukakTask.DirjenApproval:
        title = 'Direktur Jenderal';
        approvalAction = ApprovalAction.Return;
        approveFn$ = (id, model) => this.permitService.approveDirjenAsync(id, model);
        break;
      case SiukakTask.DirjenSignature:
        title = 'Tanda Tangan Direktur Jenderal';
        approvalAction = ApprovalAction.Return | ApprovalAction.Passphrase;
        approveFn$ = (id, model) => this.permitService.signAsync(id, model);
        break;
      case SiukakTask.Finalize:
        title = 'Finalisasi';
        approveFn$ = (id, model) => this.permitService.finalizeAsync(id, model);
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
    instance.customButtonLabel = customButtonLabel;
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
          let errorMessage = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, errorMessage);
        },
      });
  }
  

  showPreviewModal(entity: Siukak): void {
    let modal = this.modalService.create<DocumentPreviewComponent>({
      nzTitle: 'Lihat Dokumen',
      nzContent: DocumentPreviewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '80%',
      nzStyle: { top: '20px' },
    });

    let instance = modal.getContentComponent();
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

  showAuditorModal(entity: Siukak): void {
    let modal = this.modalService.create<SiukakAuditorFormComponent>({
      nzTitle: 'Form Tim Peninjauan Lapangan',
      nzContent: SiukakAuditorFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '50%',
    });

    let instance = modal.getContentComponent();
    instance.baId = entity.id;
    instance.task = this.task;
    instance.updateAuditor
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          return this.permitService
            .updateAuditorEvaluatorAsync(entity.id, model)
            .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Form Tim Peninjauan Lapangan berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        },
      });
  }

  showConclusionModal(entity: Siukak): void {
    let modal = this.modalService.create<SiukakConclusionFormComponent>({
      nzTitle: 'Dokumen Hasil Pemeriksaan/Audit',
      nzContent: SiukakConclusionFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
      nzWidth: '50%',
    });

    let instance = modal.getContentComponent();
    instance.siukakId = entity.id;
    instance.task = this.task;
    instance.updateConclusion
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) => {
          return this.permitService
            .updateConclusionEvaluatorAsync(entity.id, model)
            .pipe(catchError(this.catchError));
        }),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Hasil Peninjauan penyelenggara pelabuhan berhasil disimpan.'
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

  showUploadNc(entity: Siukak): void {
    let modal =
      this.modalService.create<SiukakNcFormComponent>({
        nzTitle: `Form Unggah NC`,
        nzContent: SiukakNcFormComponent,
        nzViewContainerRef: this.viewContainerRef,
        nzFooter: null,
      });

    let instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.uploadNc
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .uploadNcAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Unggah NC berhasil disimpan.'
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

  setDocumentMap(entities: Siukak[]): void {
    let documentTypes = [
      SiukakDocumentType.SuratIjin,
      SiukakDocumentType.Invoice,
      SiukakDocumentType.Receipt,
      SiukakDocumentType.EvaluationInvoice,
      SiukakDocumentType.EvaluationReceipt,
    ];

    entities.forEach((entity) => {
      let map = new Map<SiukakDocumentType, SiukakDocument>();
      let documents = entity.documents;
      documentTypes.forEach((type) => {
        let document = documents
          .filter((e) => e.type === type)
          .sort((a, b) => b.id - a.id)[0];
        document && map.set(type, document);
      });

      this.documentMap.set(entity.id, map);
    });
  }

  downloadFile(document: SiukakDocument): void {
    if (!document) return;

    let urlParts = document.upload.url.split('/');
    this.permitService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, document.upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  showInputFormNumberModal(entity: Siukak): void {
    let modal = this.modalService.create<SiukakInputFormNumberFormComponent>({
      nzTitle: `Form Nomor Blanko`,
      nzContent: SiukakInputFormNumberFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.permitId = entity.id;
    instance.formNumberSubmitted
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.permitService
            .inputFormNumberAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Nomor Blanko berhasil disimpan.'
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
}
