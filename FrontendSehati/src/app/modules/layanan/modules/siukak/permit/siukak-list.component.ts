import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Siukak } from '@app/core/models/gen/siukak';
import { SiukakDocument } from '@app/core/models/gen/siukakDocument';
import { SiukakDocumentType } from '@app/core/models/gen/siukakDocumentType';
import { SiukakStatus } from '@app/core/models/gen/siukakStatus';
import { Query } from '@app/core/models/query';
import { AuthService } from '@app/core/services/auth.service';
import { SiukakService } from '@app/core/services/sehati/siukak.service';
import { SharedService } from '@app/core/services/shared.service';
import { AssignEvaluatorFormComponent } from '@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component';
import { CheckBillingStatusComponent } from '@app/modules/shared-layanan/components/check-billing-status/check-billing-status.component';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import {
  Observable,
  Subject,
  catchError,
  debounceTime,
  filter,
  forkJoin,
  mergeMap,
  of,
  takeUntil,
  tap,
} from 'rxjs';
import { SiukakViewComponent } from './siukak-view.component';
import { LayananTariffType } from '@app/core/models/gen/layananTariffType';
import { LayananType } from '@app/core/models/gen/layananType';
import { ChecklistViewComponent } from '@app/modules/shared-layanan/components/checklist/checklist-view.component';
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { SiukakNcFormComponent } from '../components/siukak-nc-form.component';
import { ApprovalStatus } from '@app/core/models/gen/approvalStatus';
import { SiukakInputFormNumberFormComponent } from '../components/siukak-input-form-number-form.component';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-siukak-list',
  templateUrl: './siukak-list.component.html',
  styleUrls: ['./siukak-list.component.less'],
})
export class SiukakListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: Siukak[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list',
  };

  defaultSort: string = '-id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;

  documentMap: Map<number, Map<SiukakDocumentType, SiukakDocument>> = new Map();

  isEvaluator$: Observable<boolean>;

  SehatiRole = SehatiRole;
  SiukakStatus = SiukakStatus;
  SiukakDocumentType = SiukakDocumentType;
  LayananType = LayananType;
  LayananTariffType = LayananTariffType;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;

  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  hasActivePermit = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private permitService: SiukakService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar SIUKAK');
    this.checkHasActivePermit();
    this.setQueryParamsListener();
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
        let { page, perPage, keywords, sort, queryType, ...rest } = params;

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
    let data$ = this.permitService.getAllAsync(query);
    let total$ = this.permitService.countAsync(query);

    forkJoin([data$, total$]).subscribe(([data, total]) => {
      this.entities = data;
      this.totalEntities = total;
      this.isLoading = false;
      this.setDocumentMap(data);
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

  submit(entity: Siukak): void {
    this.isSubmitting = true;
    this.permitService.submitAsync(entity.id).subscribe({
      next: (res) => {
        this.notification.success(null, 'Pengajuan permohonan berhasil.');
        this.fetch(this.query);
        this.isSubmitting = false;
      },
      error: (error) => {
        let message = error.error?.detail || 'Pengajuan permohonan gagal.';
        this.notification.error(null, message);
        this.isSubmitting = false;
      },
    });
  }

  confirmSend(entity: Siukak): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity),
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

  showChecklistModal(entity: Siukak): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.Siukak;
    instance.getAllFn = this.permitService.getAllChecklistsAsync.bind(
      this.permitService
    );
  }

  checkHasActivePermit(): void {
    const activeStatuses = [];
    for (const value of Object.values(SiukakStatus)) {
      if (typeof value === "number") {
        if (value !== SiukakStatus.Rejected && value !== SiukakStatus.Finished) {
          activeStatuses.push(value);
        }
      }
    };

    this.permitService
      .getAllAsync()
      .subscribe((res) => {
        this.hasActivePermit = res.some((permit) => activeStatuses.includes(permit.lastStatus));
      });
  }

  showActivePermitExistNotification(): void {
    this.notification.warning(
      'Peringatan',
      'Tidak dapat membuat permohonan baru sampai permohonan yang sudah diajukan selesai'
    );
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

  showUploadNcApprovalModal(entity: Siukak): void {
    this.isSubmitting = true;

    this.permitService.approveNcUploadAsync(entity.id, {
      status: ApprovalStatus.Approve,
      taskId: entity.taskId,
    }).subscribe({
      next: (res) => {
      this.isSubmitting = false;
      this.notification.success(null, 'Persetujuan NC berhasil.');
        this.fetch(this.query);
      },
      error: (error) => {
        this.isSubmitting = false;
        let message = error.error?.detail || 'Persetujuan NC gagal.';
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
