import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { BeritaAcaraPerpanjanganPengembanganTersus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersus";
import { BeritaAcaraPerpanjanganPengembanganTersusDocumentType } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusDocumentType";
import { BeritaAcaraPerpanjanganPengembanganTersusStatus } from "@app/core/models/gen/beritaAcaraPerpanjanganPengembanganTersusStatus";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Query } from "@app/core/models/query";
import { EnvironmentService } from "@app/core/services/environment.service";
import { BeritaAcaraPerpanjanganPengembanganTersusService } from "@app/core/services/sehati/beritaAcaraPerpanjanganPengembanganTersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations } from "@app/modules/layanan/configs/tersus/berita-acara-perpanjangan-pengembangan-tersus-document.config";
import { DatePickerFormComponent } from "@app/modules/shared-layanan/components/date-picker/date-picker-form.component";
import { DocumentUploadConfiguration } from "@app/modules/shared-layanan/components/document-upload/document-upload-configuration";
import { saveAs } from 'file-saver';
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Observable, Subject, catchError, debounceTime, filter, forkJoin, mergeMap, of, takeUntil, tap } from "rxjs";
import { BeritaAcaraPerpanjanganPengembanganTersusViewComponent } from "./berita-acara-perpanjangan-pengembangan-tersus-view.component";
import { LayananType } from "@app/core/models/gen/layananType";
import { ChecklistViewComponent } from "@app/modules/shared-layanan/components/checklist/checklist-view.component";
import { TransactionTimelineComponent } from "@app/modules/shared-layanan/components/transaction/transaction-timeline.component";
import { getLayananTransactionTimelineConfigs } from "@app/modules/shared-layanan/components/transaction/transaction-timeline.config";

@Component({
  selector: 'app-berita-acara-perpanjangan-pengembangan-tersus-list',
  templateUrl: './berita-acara-perpanjangan-pengembangan-tersus-list.component.html',
  styleUrls: ['./berita-acara-perpanjangan-pengembangan-tersus-list.component.less']
})
export class BeritaAcaraPerpanjanganPengembanganTersusListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: BeritaAcaraPerpanjanganPengembanganTersus[] = [];
  documents: Partial<DocumentUploadConfiguration<BeritaAcaraPerpanjanganPengembanganTersusDocumentType>>[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 25,
    sort: '-id',
    queryType: 'list'
  }

  defaultSort: string = '-id';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  isSubmitting: boolean = false;

  SehatiRole = SehatiRole;
  BeritaAcaraPerpanjanganPengembanganTersusStatus = BeritaAcaraPerpanjanganPengembanganTersusStatus;

  serviceSehatiUrl: string;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.baService.getAllNotesAsync.bind(this.baService);
  createNoteFn = this.baService.createNoteAsync.bind(this.baService);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private baService: BeritaAcaraPerpanjanganPengembanganTersusService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
    private environmentService: EnvironmentService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Berita Acara Perpanjangan Pengembangan Tersus');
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
    let data$ = this.baService.getAllAsync(query);
    let total$ = this.baService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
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

    let queryParams = { page: this.query.page, perPage: this.query.perPage, sort: this.query.sort };
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' })
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  showAuditDateModal(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    let modal = this.modalService.create<DatePickerFormComponent>({
      nzTitle: 'Form Tanggal Audit',
      nzContent: DatePickerFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.date = entity.auditDate;
    instance.dateSave
      .pipe(
        takeUntil(instance.destroyed$),
        tap(model => model === null && modal.close()),
        filter(model => model !== null),
        mergeMap((model) => this.baService.assignAuditDateAsync(entity.id, { date: model }).pipe(catchError(this.catchError))),
        filter(res => res !== null)
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Tanggal audit berhasil disimpan.');
          this.fetch(this.query);
          modal.close();
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  submit(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    this.isSubmitting = true;
    this.baService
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

  confirmSend(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity)
    });
  }

  confirmDelete(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus berita acara ini?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(entity.id)
    })
  }

  delete(id: number) {
    this.baService
      .deleteAsync(id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Penghapusan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  view(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    let modal = this.modalService.create<BeritaAcaraPerpanjanganPengembanganTersusViewComponent>({
      nzTitle: 'Lihat Berita Acara',
      nzContent: BeritaAcaraPerpanjanganPengembanganTersusViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().beritaAcaraId = entity.id;
  }

  showChecklistModal(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.BaPerpanjanganPengembanganTersus;
    instance.getAllFn = this.baService.getAllChecklistsAsync.bind(this.baService);
  }

  downloadFile(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    this.documents = getBeritaAcaraPerpanjanganPengembanganTersusDocumentConfigurations(
      this.baService,
      entity.documents,
      [BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratIjin],
    );

    let data = this.documents[0].data.upload
    let urlParts = data.url.split('/');

    this.baService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, data.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
        this.notification.error(null, message);
      }
    })
  }

  showProgressTrackerStatusModal(entity: BeritaAcaraPerpanjanganPengembanganTersus): void {
    let layananType = LayananType.BaPerpanjanganPengembanganTersus;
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
}

