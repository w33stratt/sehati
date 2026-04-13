import { Component, OnDestroy, OnInit } from '@angular/core';
import { debounceTime, forkJoin, Subject, takeUntil } from "rxjs";
import { Query } from "@app/core/models/query";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { getNzSortString } from "@app/core/helpers/sort";
import { ActivatedRoute, Router } from "@angular/router";
import { SharedService } from "@app/core/services/shared.service";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzModalService } from "ng-zorro-antd/modal";
import { Service } from "@app/core/models/gen/service";
import { ServiceCategory } from "@app/core/models/gen/serviceCategory";
import { ServiceCategoryService } from "@app/core/services/portal/serviceCategory.service";
import { EnvironmentService } from "@app/core/services/environment.service";
import { ServiceCategoryListFilter } from "@app/modules/admin/components/service-category/service-category-list-filter.component";

@Component({
  selector: 'app-service-category-list',
  templateUrl: './service-category-list.component.html',
  styleUrl: './service-category-list.component.less'
})
export class ServiceCategoryListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  serviceCategories: ServiceCategory[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'order',
  }

  defaultSort: string = 'order';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  serverUrl: string;
  fallbackImage = 'assets/images/no-image/no-image-medium.jpg';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceCategoryService: ServiceCategoryService,
    private sharedService: SharedService,
    private notificationService: NzNotificationService,
    private modalService: NzModalService,
    private environmentService: EnvironmentService,
  ) {
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Kategori Layanan');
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
    let data$ = this.serviceCategoryService.getAllAsync(query);
    let total$ = this.serviceCategoryService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.serviceCategories = data;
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

  onFilterChange(filter: ServiceCategoryListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(serviceCategory: Service): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${serviceCategory.name}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(serviceCategory.id)
    })
  }

  delete(id: number) {
    this.serviceCategoryService
      .deleteAsync(id)
      .subscribe((result) => {
        if (result === id) {
          this.notificationService.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        }
      });
  }

  handleImageError(event: any) {
    event.target.src = this.fallbackImage;
  }
}
