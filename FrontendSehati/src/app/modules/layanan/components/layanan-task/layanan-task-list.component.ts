import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { LayananTask } from "@app/core/models/gen/layananTask";
import { LayananTaskStatus } from "@app/core/models/gen/layananTaskStatus";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";
import { Query } from "@app/core/models/query";
import { LayananTaskService } from "@app/core/services/sehati/layananTask.service";
import { SharedService } from "@app/core/services/shared.service";
import { TariffListFilter } from "@app/modules/admin/components/tariff/tariff-list-filter.component";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, forkJoin, takeUntil } from "rxjs";

@Component({
  selector: 'app-layanan-task-list',
  styleUrls: ['./layanan-task-list.component.less'],
  templateUrl: './layanan-task-list.component.html'
})
export class LayananTaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  layananTasks: LayananTask[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'id',
    status: LayananTaskStatus.Submitted
  };

  defaultSort: string = 'id';
  isLoading: boolean = false;
  isFirstLoading: boolean = true;

  layananTypeConfigs = LayananTypeConfigs

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private layananTaskService: LayananTaskService,
    private sharedService: SharedService
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Proses Berjalan');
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
        let { page, perPage, keywords, sort, status, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          status: status || this.query.status,
          keywords: keywords,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;

    let data$ = this.layananTaskService.getAllAsync(query);
    let total$ = this.layananTaskService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.layananTasks = data;
        this.totalEntities = total;
        this.isLoading = false;
      });
  }

  view(entity: LayananTask): void {    
    let layananConfig = this.layananTypeConfigs.find(l => l.value.toString() === entity.layananType);  
    if (!layananConfig)
      return;

    this.sharedService.updateOpenMenu(layananConfig.menu);
    this.sharedService.setLayananCategory(layananConfig.category);
    let layananNumber = entity.number;
    let layananListUrl = `${layananConfig.listUrl}?keywords=${layananNumber}`;      
    this.router.navigateByUrl(layananListUrl);
  }
}
