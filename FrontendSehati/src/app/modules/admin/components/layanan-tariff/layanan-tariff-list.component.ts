import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { LayananTariff } from "@app/core/models/gen/layananTariff";
import { Query } from "@app/core/models/query";
import { LayananTariffService } from "@app/core/services/sehati/layananTariff.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";

@Component({
  selector: 'app-layanan-tariff-list',
  styleUrls: ['./layanan-tariff-list.component.less'],
  templateUrl: './layanan-tariff-list.component.html'
})
export class LayananTariffListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  layananTariffs: LayananTariff[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'id',
    queryType: 'list'
  };

  defaultSort: string = 'id';
  isLoading: boolean = false;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private modalService: NzModalService,
    private notification: NzNotificationService,
    private layananTariffService: LayananTariffService,
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Layanan Tarif');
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
        let { page, perPage, queryType, keywords, sort, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          queryType: this.query.queryType,
          keywords: keywords,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;

    let data$ = this.layananTariffService.getAllAsync(query);
    let total$ = this.layananTariffService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.layananTariffs = data;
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

  confirmDelete(layananTariff: LayananTariff): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus data ini?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(layananTariff)
    })
  }

  delete(layananTariff: LayananTariff): void {
    this.layananTariffService
      .deleteAsync(layananTariff.id)
      .subscribe({
        next: (res) => {
          this.notification.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        },
        error: (error) => {
          let message = error.error?.detail || 'Penghapusan gagal.';
          this.notification.error(null, message);
        }
      })
  }
}