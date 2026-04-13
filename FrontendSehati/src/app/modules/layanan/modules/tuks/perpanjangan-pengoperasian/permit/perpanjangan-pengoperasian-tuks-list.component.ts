import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { LayananType } from "@app/core/models/gen/layananType";
import { PerpanjanganPengoperasianTuks } from "@app/core/models/gen/perpanjanganPengoperasianTuks";
import { PerpanjanganPengoperasianTuksDocument } from "@app/core/models/gen/perpanjanganPengoperasianTuksDocument";
import { PerpanjanganPengoperasianTuksDocumentType } from "@app/core/models/gen/perpanjanganPengoperasianTuksDocumentType";
import { PerpanjanganPengoperasianTuksStatus } from "@app/core/models/gen/perpanjanganPengoperasianTuksStatus";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Query } from "@app/core/models/query";
import { PerpanjanganPengoperasianTuksService } from "@app/core/services/sehati/perpanjanganPengoperasianTuks.service";
import { SharedService } from "@app/core/services/shared.service";
import { AssignEvaluatorFormComponent } from "@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component";
import { PermitExpiredMonthsFormComponent } from "@app/modules/shared-layanan/components/permit-expired-months-form/permit-expired-months-form.component";
import { saveAs } from "file-saver";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Observable, Subject, catchError, filter, forkJoin, mergeMap, of, takeUntil, tap } from "rxjs";
import { PerpanjanganPengoperasianTuksViewComponent } from "./perpanjangan-pengoperasian-tuks-view.component";
import { ChecklistViewComponent } from "@app/modules/shared-layanan/components/checklist/checklist-view.component";
import { TransactionTimelineComponent } from "@app/modules/shared-layanan/components/transaction/transaction-timeline.component";
import { getLayananTransactionTimelineConfigs } from "@app/modules/shared-layanan/components/transaction/transaction-timeline.config";

@Component({
  selector: 'app-perpanjangan-pengoperasian-tuks-list',
  templateUrl: './perpanjangan-pengoperasian-tuks-list.component.html',
  styleUrls: ['./perpanjangan-pengoperasian-tuks-list.component.less']
})
export class PerpanjanganPengoperasianTuksListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: PerpanjanganPengoperasianTuks[] = [];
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
  PerpanjanganPengoperasianTuksStatus = PerpanjanganPengoperasianTuksStatus;
  PerpanjanganPengoperasianTuksDocumentType = PerpanjanganPengoperasianTuksDocumentType;
  LayananType = LayananType;

  documentMap: Map<number, Map<PerpanjanganPengoperasianTuksDocumentType, PerpanjanganPengoperasianTuksDocument>> = new Map();

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: PerpanjanganPengoperasianTuksService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Perpanjangan Pengoperasian Tuks');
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

  showProgressTrackerStatusModal(entity: PerpanjanganPengoperasianTuks): void {
    let layananType = LayananType.PerpanjanganPengoperasianTuks;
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

  submit(entity: PerpanjanganPengoperasianTuks): void {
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

  confirmSend(entity: PerpanjanganPengoperasianTuks): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity)
    });
  }

  view(entity: PerpanjanganPengoperasianTuks): void {
    let modal = this.modalService.create<PerpanjanganPengoperasianTuksViewComponent>({
      nzTitle: 'Lihat Perpanjangan Pengoperasian Tuks',
      nzContent: PerpanjanganPengoperasianTuksViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().permitId = entity.id;
  }

  setDocumentMap(entities: PerpanjanganPengoperasianTuks[]): void {
    let documentTypes = [
      PerpanjanganPengoperasianTuksDocumentType.SuratIjin,
      PerpanjanganPengoperasianTuksDocumentType.Invoice,
      PerpanjanganPengoperasianTuksDocumentType.Receipt
    ];

    entities.forEach(entity => {
      let map = new Map<PerpanjanganPengoperasianTuksDocumentType, PerpanjanganPengoperasianTuksDocument>();
      let documents = entity.documents;
      documentTypes.forEach(type => {
        let document = documents.filter(e => e.type === type).sort((a, b) => b.id - a.id)[0];
        document && map.set(type, document);
      });

      this.documentMap.set(entity.id, map);
    });

  }

  downloadFile(document: PerpanjanganPengoperasianTuksDocument): void {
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

  showAssignEvaluatorModal(entity: PerpanjanganPengoperasianTuks): void {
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

  showPermitExpiredMonthsModal(entity: PerpanjanganPengoperasianTuks): void {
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

  showChecklistModal(entity: PerpanjanganPengoperasianTuks): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.PerpanjanganPengoperasianTuks;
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
      .mockAsync({ ossLicenseCode: '022000000175' })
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