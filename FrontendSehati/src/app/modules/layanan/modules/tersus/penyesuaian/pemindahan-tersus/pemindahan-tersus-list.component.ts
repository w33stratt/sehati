import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { PemindahanTersus } from "@app/core/models/gen/pemindahanTersus";
import { Query } from "@app/core/models/query";
import { PemindahanTersusService } from "@app/core/services/sehati/pemindahanTersus.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import { PemindahanTersusFormComponent } from "./pemindahan-tersus-form.component";

@Component({
  selector: 'app-pemindahan-tersus-list',
  styleUrls: ['./pemindahan-tersus-list.component.less'],
  templateUrl: './pemindahan-tersus-list.component.html'
})
export class PemindahanTersusListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  totalEntities: number;
  isSubmitting: boolean = false;

  pemindahanTersuses: PemindahanTersus[] = [];

  query: Query = {
    page: 1,
    perPage: 50,
    keywords: null,
    sort: '-id',
    queryType: 'list'
  }

  defaultSort: string = '-id';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pemindahanTersusService: PemindahanTersusService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private sharedService: SharedService,
    private viewContainerRef: ViewContainerRef
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Pemindahan Terminal Khusus');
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
    let data$ = this.pemindahanTersusService.getAllAsync(query);
    let total$ = this.pemindahanTersusService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.pemindahanTersuses = data;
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

  confirmGenerate(pemindahanTersus: PemindahanTersus): void {
    this.modalService.confirm({
      nzTitle: `Buat Token Baru`,
      nzContent: `Token baru akan dibuat. Harap disimpan.`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.generate(pemindahanTersus)
    });
  }

  generate(pemindahanTersus: PemindahanTersus): void {
    this.pemindahanTersusService
      .generateAsync(pemindahanTersus.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Token berhasil dibuat.');
          this.fetch(this.query);
        },
        error: (errorResponse) => {
          let message = errorResponse.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
        }
      });
  }

  confirmDelete(pemindahanTersus: PemindahanTersus): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus pemindahan terminal khusus ini?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(pemindahanTersus)
    });
  }

  delete(pemindahanTersus: PemindahanTersus): void {
    this.pemindahanTersusService
      .deleteAsync(pemindahanTersus.id)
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

  showPemindahanTersusFormModal(): void {
    let modal = this.modalService.create<PemindahanTersusFormComponent>({
      nzTitle: 'Form Pemindahan Terminal Khusus',
      nzWidth: 800,
      nzContent: PemindahanTersusFormComponent,
      nzViewContainerRef: this.viewContainerRef,
      nzFooter: null,
    });

    let instance = modal.getContentComponent();
    instance.updatePemindahanTersus
      .pipe(takeUntil(this.destroyed$))
      .subscribe(() => {
        this.fetch(this.query);
        modal.close();
      });
  }
}