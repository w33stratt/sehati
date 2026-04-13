import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { Company } from "@app/core/models/gen/company";
import { Query } from "@app/core/models/query";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import {CompanyListFilter} from "@app/modules/admin/components/company/company-list-filter.component";

@Component({
  selector: 'app-company-list',
  styleUrls: ['./company-list.component.less'],
  templateUrl: 'company-list.component.html'
})
export class CompanyListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  companies: Company[] = [];
  totalEntities: number;
  isSubmitting: boolean = false;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'id',
  };

  defaultSort: string = 'id';
  isLoading: boolean = false;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private companyService: CompanyService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Perusahaan');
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

    let data$ = this.companyService.getAllAsync(query);
    let total$ = this.companyService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.companies = data;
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

  onFilterChange(filter: CompanyListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  sync(company: Company): void {
    this.isSubmitting = true;
    this.companyService
      .syncAsync(company.id)
      .subscribe({
        next: (result) => {
          this.notification.success(null, 'Penyimpanan berhasil.');
          this.fetch(this.query);
          this.isSubmitting = false;
        },
        error: (error) => {
          let message = error.error?.detail || 'Penyimpanan gagal.';
          this.notification.error(null, message);
          this.isSubmitting = false;
        }
      });
  }
}
