import { Component, OnDestroy, OnInit, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { getNzSortString } from '@app/core/helpers/sort';
import { SehatiRole } from '@app/core/models/gen/sehatiRole';
import { Query } from '@app/core/models/query';
import { SharedService } from '@app/core/services/shared.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import {
  Observable,
  Subject,
  catchError,
  filter,
  forkJoin,
  mergeMap,
  of,
  takeUntil,
  tap,
} from 'rxjs';
import { saveAs } from 'file-saver';
import { DocumentUploadConfiguration } from '@app/modules/shared-layanan/components/document-upload/document-upload-configuration';
import { KerjaReklamasi } from '@app/core/models/gen/kerjaReklamasi';
import { KerjaReklamasiDocumentType } from '@app/core/models/gen/kerjaReklamasiDocumentType';
import { KerjaReklamasiStatus } from '@app/core/models/gen/kerjaReklamasiStatus';
import { PerpanjanganKerjaReklamasiService } from '@app/core/services/sehati/perpanjanganKerjaReklamasi.service';
import { PerpanjanganKerjaReklamasiViewComponent } from './perpanjangan-kerja-reklamasi-view.component';
import { getPerpanjanganKerjaReklamasiDocumentConfigurations } from '@app/modules/layanan/configs/keruk/perpanjangan-kerja-reklamasi-document.config';
import { LayananType } from '@app/core/models/gen/layananType';
import { ChecklistViewComponent } from '@app/modules/shared-layanan/components/checklist/checklist-view.component';
import { getLayananTransactionTimelineConfigs } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.config';
import { TransactionTimelineComponent } from '@app/modules/shared-layanan/components/transaction/transaction-timeline.component';
import { AssignEvaluatorFormComponent } from '@app/modules/shared-layanan/components/assign-evaluator/assign-evaluator-form.component';
@Component({
  selector: 'app-perpanjangan-kerja-reklamasi-list',
  templateUrl: './perpanjangan-kerja-reklamasi-list.component.html',
  styleUrls: ['./perpanjangan-kerja-reklamasi-list.component.less'],
})
export class PerpanjanganKerjaReklamasiListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  entities: KerjaReklamasi[] = [];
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

  documents: Partial<DocumentUploadConfiguration<KerjaReklamasiDocumentType>>[] = [];

  SehatiRole = SehatiRole;
  KerjaReklamasiStatus = KerjaReklamasiStatus;

  selectedEntityId: number;
  isSidebarVisible: boolean = false;
  getAllNoteFn = this.permitService.getAllNotesAsync.bind(this.permitService);
  createNoteFn = this.permitService.createNoteAsync.bind(this.permitService);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private permitService: PerpanjanganKerjaReklamasiService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Perpanjangan Kerja Reklamasi');
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams.pipe(takeUntil(this.destroyed$)).subscribe((params) => {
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
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' });
  }

  onFilterChange(filter: any): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  submit(entity: KerjaReklamasi): void {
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

  confirmSend(entity: KerjaReklamasi): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Pengiriman',
      nzContent: `Apakah anda yakin ingin mengirim permohonan ini?`,
      nzOkText: 'OK',
      nzOkDanger: false,
      nzCancelText: 'Batal',
      nzOnOk: () => this.submit(entity),
    });
  }

  view(entity: KerjaReklamasi): void {
    let modal = this.modalService.create<PerpanjanganKerjaReklamasiViewComponent>({
      nzTitle: 'Lihat Perpanjangan Kerja Reklamasi',
      nzContent: PerpanjanganKerjaReklamasiViewComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzWidth: '75%',
    });

    modal.getContentComponent().permitId = entity.id;
  }

  downloadFile(entity: KerjaReklamasi): void {
    this.documents = getPerpanjanganKerjaReklamasiDocumentConfigurations(
      this.permitService,
      entity.documents,
      [KerjaReklamasiDocumentType.SuratIjin],
    );

    let data = this.documents[0].data.upload;
    let urlParts = data.url.split('/');

    this.permitService.downloadAsync(urlParts[0], urlParts[1], null).subscribe({
      next: (res) => {
        saveAs(res, data.name);
      },
      error: (error) => {
        let message = error.error?.detail || 'Unduh gagal.';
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

  showChecklistModal(entity: KerjaReklamasi): void {
    let modal = this.modalService.create({
      nzTitle: 'Lihat Checklist',
      nzContent: ChecklistViewComponent,
      nzViewContainerRef: this.viewContainerRef,
    });

    let instance = modal.getContentComponent();
    instance.entityId = entity.id;
    instance.layananType = LayananType.PerpanjanganKerjaReklamasi;
    instance.getAllFn = this.permitService.getAllChecklistsAsync.bind(this.permitService);
  }

  showProgressTrackerStatusModal(entity: KerjaReklamasi): void {
    let layananType = LayananType.PerpanjanganKerjaReklamasi;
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

  showAssignEvaluatorModal(entity: KerjaReklamasi): void {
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
          this.permitService
            .assignEvaluatorAsync(entity.id, model)
            .pipe(catchError(this.catchError)),
        ),
        filter((res) => res !== null),
      )
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Penugasan auditor berhasil disimpan.');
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
