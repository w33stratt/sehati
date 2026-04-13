import { Component, OnDestroy, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { Company } from "@app/core/models/gen/company";
import { UnavailableUser } from "@app/core/models/gen/unavailableUser";
import { Query } from "@app/core/models/query";
import { CompanyService } from "@app/core/services/sehati/company.service";
import { UnavailableUserService } from "@app/core/services/sehati/unavailableUser.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import { UnavailableFormComponent } from "./unavailable-user-form.component";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";

@Component({
  selector: 'app-unavailable-user-list',
  styleUrls: ['./unavailable-user-list.component.less'],
  templateUrl: 'unavailable-user-list.component.html'
})
export class UnavailableUserListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  unavailableUsers: UnavailableUser[] = [];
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
    private unavailableUserService: UnavailableUserService,
    private sharedService: SharedService,
    private notification: NzNotificationService,
    private modalService: NzModalService,
    private viewContainerRef: ViewContainerRef
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Evaluator Berhalangan');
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
          queryType: this.query.queryType,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;

    let data$ = this.unavailableUserService.getAllAsync(query);
    let total$ = this.unavailableUserService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.unavailableUsers = data;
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

  confirmDelete(entity: UnavailableUser): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus data ini?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(entity)
    })
  }

  delete(entity: UnavailableUser): void {
    this.unavailableUserService
      .deleteAsync(entity.id)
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