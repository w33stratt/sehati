import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { TaskCountDto } from "@app/core/models/gen/taskCountDto";
import { TaskSearchResponseCompactDto } from "@app/core/models/gen/taskSearchResponseCompactDto";
import { Query } from "@app/core/models/query";
import { TaskListService } from "@app/core/services/sehati/taskList.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, takeUntil } from "rxjs";
import { LayananTaskUrlPipe } from "../../pipes/layanan-task-url.pipe";
import { LayananTypeConfigs } from "@app/core/models/layanan.config";
import { TaskListFilter } from "./task-list-filter.component";

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.less']
})
export class TaskListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  query: Query = {
    page: 1,
    perPage: 10,
    sort: 'creationTime',
    searchAfter: [],
    searchBefore: [],
  }

  entities: TaskSearchResponseCompactDto[] = [];
  taskCount: TaskCountDto[];
  totalTaskCount: number = 0;

  position: number = 1;

  defaultSort: string = 'creationTime';
  isFirstLoading: boolean = true;
  isLoading: boolean = false;

  layananTypeConfigs = LayananTypeConfigs;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sharedService: SharedService,
    private taskListService: TaskListService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Tugas');
    this.setQueryParamsListener();
    this.getTaskQuantity();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroyed$))
      .subscribe((params) => {
        let { page, perPage, keywords, sort, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          keywords: keywords,
          ...rest,
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;
    this.taskListService
      .getAllAsync(query)
      .subscribe(tasks => {
        tasks.forEach(task => {
          task.variables.forEach(variable => {
            variable.value = JSON.parse(variable.value);
          });
        });

        this.entities = tasks;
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

    this.router.navigate([], {
      queryParams: queryParams,
      queryParamsHandling: 'merge',
    });
  }

  next(): void {
    if (this.entities.length === 0 || this.entities.length < this.query.perPage) {
      return;
    }

    this.position += 1;

    let queryParams = {
      searchAfter: this.entities[this.entities.length - 1].sortValues,
      searchBefore: null
    };

    this.router.navigate([], {
      queryParams: queryParams,
      queryParamsHandling: 'merge',
    });
  }

  prev(): void {
    if (this.entities.length === 0)
      return;

    this.position -= 1;

    let queryParams = {
      searchAfter: null,
      searchBefore: this.entities[0].sortValues
    };

    this.router.navigate([], {
      queryParams: queryParams,
      queryParamsHandling: 'merge',
    });
  }

  onFilterChange(filter: TaskListFilter): void {
    this.router.navigate([], {
      queryParams: filter,
      queryParamsHandling: 'merge',
    });
  }

  getTaskQuantity(): void {
    this.sharedService.getTaskCount()
      .pipe(takeUntil(this.destroyed$))
      .subscribe(taskCount => {
        this.taskCount = taskCount;
        this.totalTaskCount = taskCount.reduce((acc, curr) => acc + curr.count, 0);
      });
  }

  view(entity: TaskSearchResponseCompactDto): void {
    let layananTaskUrl = new LayananTaskUrlPipe().transform(entity.taskDefinitionId);
    let layananType = parseInt(entity.variables.find(v => v.name === 'type')?.value);

    let layananConfig = this.layananTypeConfigs.find(l => l.value === layananType);
    if (layananConfig) {
      this.sharedService.updateOpenMenu(layananConfig.menu);
      this.sharedService.setLayananCategory(layananConfig.category);
    }

    let layananNumber = entity.variables.find(v => v.name === 'number')?.value;
    if (layananNumber) {
      layananTaskUrl = `${layananTaskUrl}?keywords=${layananNumber}`;
    }

    this.router.navigateByUrl(layananTaskUrl);
  }
}