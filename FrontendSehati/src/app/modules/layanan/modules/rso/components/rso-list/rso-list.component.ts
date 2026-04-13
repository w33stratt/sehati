import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { Rso } from '@app/core/models/gen/rso';
import { RsoDocument } from '@app/core/models/gen/rsoDocument';
import { RsoDocumentType } from '@app/core/models/gen/rsoDocumentType';
import { RsoStatus } from '@app/core/models/gen/rsoStatus';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { RsoService } from '@app/core/services/sehati/rso.service';
import { SharedService } from '@app/core/services/shared.service';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { saveAs } from 'file-saver';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import {
  catchError,
  filter,
  forkJoin,
  mergeMap,
  Observable,
  of,
  Subject,
  takeUntil,
  tap,
} from 'rxjs';
import { RsoViewComponent } from './rso-view.component';
import { LayananType } from '@app/core/models/gen/layananType';
import { RsoUploadPresentationReportFormComponent } from '../rso-form/rso-upload-presentation-report-form.component';
import { ChecklistViewComponent } from '@app/modules/shared-layanan/components/checklist/checklist-view.component';
import { AssignEvaluatorFormComponent } from '@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component';
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';

@Component({
  selector: 'app-rso-list',
  templateUrl: './rso-list.component.html',
  styleUrls: ['./rso-list.component.less'],
})
export class RsoListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: Rso[] = [];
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
  RsoStatus = RsoStatus;
  RsoDocumentType = RsoDocumentType;
  LayananType = LayananType;

  documents: Partial<DocumentUploadConfiguration<RsoDocumentType>>[] = [];

  documentMap: Map<number, Map<RsoDocumentType, RsoDocument>> = new Map();

  serviceSehatiUrl: string;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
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

  ngOnInit() {
    this.sharedService.setTitle('RSO (Recognized Security Organization)');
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
    let data$ = this.rsoService.getAllAsync(query);
    let total$ = this.rsoService.countAsync(query);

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

  submit(entity: Rso): void {
    this.isSubmitting = true;
    this.rsoService.submitAsync(entity.id).subscribe({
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

  confirmSend(entity: Rso): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity),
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

  openNoteSidebar(entityId: any): void {
    this.selectedEntityId = entityId;
    this.isSidebarVisible = true;
  }

  closeNoteSidebar(): void {
    this.isSidebarVisible = false;
  }

  downloadFile(document: RsoDocument): void {
    if (!document) return;

    let urlParts = document.upload.url.split('/');
    this.rsoService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, document.upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      },
    });
  }

  setDocumentMap(entities: Rso[]): void {
    let documentTypes = [
      RsoDocumentType.SuratIjin,
      RsoDocumentType.Invoice,
      RsoDocumentType.Receipt,
    ];

    entities.forEach((entity) => {
      let map = new Map<RsoDocumentType, RsoDocument>();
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
            .assignAuditDateAsync(entity.id, model)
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

  catchError = (error: any): Observable<any> => {
    let message = error.error?.detail || 'Penyimpanan gagal.';
    this.notification.error(null, message);
    return of(null);
  };

  showChecklistModal(entity: Rso): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.Rso;
    instance.getAllFn = this.rsoService.getAllChecklistsAsync.bind(
      this.rsoService
    );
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

  showAssignEvaluatorModal(entity: Rso): void {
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
          this.rsoService
            .assignEvaluatorAsync(entity.id, model)
            .pipe(catchError(this.catchError))
        ),
        filter((res) => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(
            null,
            'Penugasan Evaluator berhasil disimpan.'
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
