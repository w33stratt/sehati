import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { Tariff } from "@app/core/models/gen/tariff";
import { Query } from "@app/core/models/query";
import { TariffService } from "@app/core/services/sehati/tariff.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import {TariffListFilter} from "@app/modules/admin/components/tariff/tariff-list-filter.component";

@Component({
  selector: 'app-tariff-list',
  styleUrls: ['./tariff-list.component.less'],
  templateUrl: './tariff-list.component.html'
})
export class TariffListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  tariffs: Tariff[] = [];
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
    private tariffService: TariffService,
    private sharedService: SharedService
  ) {

  }

  ngOnInit(): void {
    this.sharedService.setTitle('Tarif');
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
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

  onFilterChange(filter: TariffListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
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

    let data$ = this.tariffService.getAllAsync(query);
    let total$ = this.tariffService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.tariffs = data;
        this.totalEntities = total;
        this.isLoading = false;
      });
  }
}
