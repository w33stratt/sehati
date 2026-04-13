import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormControl } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { LayananChecklist } from "@app/core/models/gen/layananChecklist";
import { LayananType } from "@app/core/models/gen/layananType";
import { Query } from "@app/core/models/query";
import { LayananChecklistService } from "@app/core/services/sehati/layananChecklist.service";
import { SharedService } from "@app/core/services/shared.service";
import { GenericFilter } from "@app/shared/components/search-filter/search-filter.component";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";

export interface ExternalLinkListFilter {
  keywords: string;
}

@Component({
  selector: 'app-checklist-list',
  styleUrls: ['./checklist-list.component.less'],
  templateUrl: './checklist-list.component.html'
})
export class ChecklistListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  layananChecklists: LayananChecklist[] = [];
  totalEntities: number;

  layananTypesControl = new FormControl();

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'type,order'
  };

  defaultSort: string = 'type,order';
  isLoading: boolean = false;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private companyService: LayananChecklistService,
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Checklist');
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
        this.layananChecklists = data;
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
}