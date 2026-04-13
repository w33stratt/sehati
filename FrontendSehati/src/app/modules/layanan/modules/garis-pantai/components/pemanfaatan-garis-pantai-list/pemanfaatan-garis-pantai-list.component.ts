import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { PemanfaatanGarisPantai } from '@app/core/models/gen/pemanfaatanGarisPantai';
import { PemanfaatanGarisPantaiStatus } from '@app/core/models/gen/pemanfaatanGarisPantaiStatus';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { PemanfaatanGarisPantaiService } from '@app/core/services/sehati/pemanfaatanGarisPantai.service';
import { SharedService } from '@app/core/services/shared.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { saveAs } from 'file-saver';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { catchError, debounceTime, filter, forkJoin, mergeMap, Observable, of, Subject, takeUntil, tap } from 'rxjs';
import { PemanfaatanGarisPantaiViewComponent } from './pemanfaatan-garis-pantai-view.component';
import { getPemanfaatanGarisPantaiConfigurations } from '@app/modules/layanan/configs/pemanfaatan-garis-pantai/pemanfaatan-garis-pantai.config';
import { PemanfaatanGarisPantaiDocumentType } from '@app/core/models/gen/pemanfaatanGarisPantaiDocumentType';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { ChecklistViewComponent } from '@app/modules/shared-layanan/components/checklist/checklist-view.component';
import { LayananType } from '@app/core/models/gen/layananType';
import { AssignEvaluatorFormComponent } from '@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component';
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-pemanfaatan-garis-pantai-list',
  templateUrl: './pemanfaatan-garis-pantai-list.component.html',
  styleUrls: ['./pemanfaatan-garis-pantai-list.component.less'],
})
export class PemanfaatanGarisPantaiListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PemanfaatanGarisPantai[] = [];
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

  SehatiRole = SehatiRole;
  PemanfaatanGarisPantaiStatus = PemanfaatanGarisPantaiStatus;

  documents: Partial<
    DocumentUploadConfiguration<PemanfaatanGarisPantaiDocumentType>
  >[] = [];

  serviceSehatiUrl: string;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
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

  ngOnInit() {
    this.sharedService.setTitle('Pemanfaatan Garis Pantai');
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
    let data$ = this.pemanfaatanGarisPantaiService.getAllAsync(query);
    let total$ = this.pemanfaatanGarisPantaiService.countAsync(query);

    forkJoin([data$, total$]).subscribe(([data, total]) => {
      this.entities = data;
      this.totalEntities = total;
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

  submit(entity: PemanfaatanGarisPantai): void {
    this.isSubmitting = true;
    this.pemanfaatanGarisPantaiService.submitAsync(entity.id).subscribe({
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

  confirmSend(entity: PemanfaatanGarisPantai): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity),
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

  openNoteSidebar(entityId: any): void {
    this.selectedEntityId = entityId;
    this.isSidebarVisible = true;
  }

  closeNoteSidebar(): void {
    this.isSidebarVisible = false;
  }

  downloadFile(entity: PemanfaatanGarisPantai): void {
    this.documents = getPemanfaatanGarisPantaiConfigurations(
      this.pemanfaatanGarisPantaiService,
      entity.documents,
      [PemanfaatanGarisPantaiDocumentType.SuratIjin]
    );

    let data = this.documents[0].data.upload;
    let urlParts = data.url.split('/');

    this.pemanfaatanGarisPantaiService
      .downloadAsync(urlParts[0], urlParts[1], null)
      .subscribe({
        next: (res) => {
          saveAs(res, data.name);
        },
        error: (error) => {
          let message = error.error?.detail || 'Unduh gagal.';
          this.notification.error(null, message);
        },
      });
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


  showChecklistModal(entity: PemanfaatanGarisPantai): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.PemanfaatanGarisPantai;
    instance.getAllFn =
      this.pemanfaatanGarisPantaiService.getAllChecklistsAsync.bind(
        this.pemanfaatanGarisPantaiService
      );
  }

  showAssignEvaluatorModal(entity: PemanfaatanGarisPantai): void {
    let modal = this.modalService.create<AssignEvaluatorFormComponent>({
      nzTitle: `Form Penugasan Evaluator`,
      nzContent: AssignEvaluatorFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.evaluators = entity.evaluators;
    instance.assignEvaluator
      .pipe(
        takeUntil(instance.destroyed$),
        tap((model) => model === null && modal.close()),
        filter((model) => model !== null),
        mergeMap((model) =>
          this.pemanfaatanGarisPantaiService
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

  catchError = (error: any): Observable<any> => {
    let message = error.error?.detail || 'Penyimpanan gagal.';
    this.notification.error(null, message);
    return of(null);
  };
}
