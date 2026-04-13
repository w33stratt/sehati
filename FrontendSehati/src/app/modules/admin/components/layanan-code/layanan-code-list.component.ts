import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { LayananCode } from "@app/core/models/gen/layananCode";
import { Query } from "@app/core/models/query";
import { LayananCodeService } from "@app/core/services/sehati/layananCode.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import {LayananCodeListFilter} from "@app/modules/admin/components/layanan-code/layanan-code-list-filter.component";

@Component({
  selector: 'app-layanan-code-list',
  styleUrls: ['./layanan-code-list.component.less'],
  templateUrl: 'layanan-code-list.component.html'
})
export class LayananCodeListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  layananCodes: LayananCode[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'id'
  };

  defaultSort: string = 'id';
  isLoading: boolean = false;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private modalService: NzModalService,
    private notification: NzNotificationService,
    private layananCodeService: LayananCodeService,
    private sharedService: SharedService
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Kode Layanan');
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
        let { page, perPage, keywords, sort, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;

    let data$ = this.layananCodeService.getAllAsync(query);
    let total$ = this.layananCodeService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.layananCodes = data;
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

  onFilterChange(filter: LayananCodeListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(layananCode: LayananCode): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus data ini?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(layananCode)
    })
  }

  delete(layananCode: LayananCode): void {
    this.layananCodeService
      .deleteAsync(layananCode.id)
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
