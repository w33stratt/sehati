import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { LayananType } from "@app/core/models/gen/layananType";
import { PengoperasianTersus } from "@app/core/models/gen/pengoperasianTersus";
import { PengoperasianTersusDocument } from "@app/core/models/gen/pengoperasianTersusDocument";
import { PengoperasianTersusDocumentType } from "@app/core/models/gen/pengoperasianTersusDocumentType";
import { PengoperasianTersusStatus } from "@app/core/models/gen/pengoperasianTersusStatus";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Query } from "@app/core/models/query";
import { PengoperasianTersusService } from "@app/core/services/sehati/pengoperasianTersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { AssignEvaluatorFormComponent } from "@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component";
import { ChecklistViewComponent } from "@app/modules/shared-layanan/components/checklist/checklist-view.component";
import { PermitExpiredMonthsFormComponent } from "@app/modules/shared-layanan/components/permit-expired-months-form/permit-expired-months-form.component";
import { saveAs } from "file-saver";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Observable, Subject, catchError, filter, forkJoin, mergeMap, of, takeUntil, tap } from "rxjs";
import { PengoperasianTersusViewComponent } from "./pengoperasian-tersus-view.component";
import { ProgressTrackerStatusComponent } from '@app/modules/shared-layanan/components/progress-tracker-status/progress-tracker-status.component';
import { TransactionTimelineComponent } from "@app/modules/shared-layanan/components/transaction/transaction-timeline.component";
import { getLayananTransactionTimelineConfigs } from "@app/modules/shared-layanan/components/transaction/transaction-timeline.config";

@Component({
  selector: 'app-pengoperasian-tersus-list',
  templateUrl: './pengoperasian-tersus-list.component.html',
  styleUrls: ['./pengoperasian-tersus-list.component.less']
})
export class PengoperasianTersusListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PengoperasianTersus[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list'
  }

  defaultSort: string = 'id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;

  SehatiRole = SehatiRole;
  PengoperasianTersusStatus = PengoperasianTersusStatus;
  PengoperasianTersusDocumentType = PengoperasianTersusDocumentType;
  LayananType = LayananType;

  documentMap: Map<number, Map<PengoperasianTersusDocumentType, PengoperasianTersusDocument>> = new Map();

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: PengoperasianTersusService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Pengoperasian Tersus');
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe(params => {
        let { page, perPage, keywords, sort, queryType, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          queryType: queryType || this.query.queryType,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.permitService.getAllAsync(query);
    let total$ = this.permitService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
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

    let queryParams = { page: this.query.page, perPage: this.query.perPage, sort: this.query.sort };
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' })
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  submit(entity: PengoperasianTersus): void {
    this.isSubmitting = true;
    this.permitService
      .submitAsync(entity.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Pengajuan permohonan berhasil.');
          this.fetch(this.query);
          this.isSubmitting = false;
        },
        error: (error) => {
          let message = error.error?.detail || 'Pengajuan permohonan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      })
  }

  confirmSend(entity: PengoperasianTersus): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity)
    });
  }

  view(entity: PengoperasianTersus): void {
    let modal = this.modalService.create<PengoperasianTersusViewComponent>({
      nzTitle: 'Lihat Pengoperasian Tersus',
      nzContent: PengoperasianTersusViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().permitId = entity.id;
  }

  setDocumentMap(entities: PengoperasianTersus[]): void {
    let documentTypes = [
      PengoperasianTersusDocumentType.SuratIjin
    ];

    entities.forEach(entity => {
      let map = new Map<PengoperasianTersusDocumentType, PengoperasianTersusDocument>();
      let documents = entity.documents;
      documentTypes.forEach(type => {
        let document = documents.filter(e => e.type === type).sort((a, b) => b.id - a.id)[0];
        document && map.set(type, document);
      });

      this.documentMap.set(entity.id, map);
    });

  }

  downloadFile(document: PengoperasianTersusDocument): void {
    if (!document) return;

    let urlParts = document.upload.url.split('/');
    this.permitService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, document.upload.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      }
    })
  }

  
  showProgressTrackerStatusModal(entity: PengoperasianTersus): void {
    let layananType = LayananType.PengoperasianTersus;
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

  showAssignEvaluatorModal(entity: PengoperasianTersus): void {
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
        tap(model => model === null && modal.close()),
        filter(model => model !== null),
        mergeMap(model => this.permitService.assignEvaluatorAsync(entity.id, model).pipe(catchError(this.catchError))),
        filter(res => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Penugasan Evaluator berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  showPermitExpiredMonthsModal(entity: PengoperasianTersus): void {
    let modal = this.modalService.create<PermitExpiredMonthsFormComponent>({
      nzTitle: `Waktu Berlaku Izin`,
      nzContent: PermitExpiredMonthsFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.permitExpiredMonths = entity.permitExpiredMonths;
    instance.permitExpiredMonthsFn = this.permitService.updateExpiredMonthsAsync.bind(this.permitService);
    instance.closeModalFn = () => modal.close();
  }

  showChecklistModal(entity: PengoperasianTersus): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.PengoperasianTersus;
    instance.getAllFn = this.permitService.getAllChecklistsAsync.bind(this.permitService);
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
  }

  mockOss(): void {
    this.permitService
      .mockAsync()
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Mock OSS berhasil.');
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Mock OSS gagal.';
          this.notification.error(null, message);
        }
      });
  }
}