import {Component, OnDestroy, OnInit} from '@angular/core';
import {debounceTime, forkJoin, Subject, takeUntil} from "rxjs";
import {Query} from "@app/core/models/query";
import {NzTableQueryParams} from "ng-zorro-antd/table";
import {getNzSortString} from "@app/core/helpers/sort";
import {ActivatedRoute, Router} from "@angular/router";
import {SharedService} from "@app/core/services/shared.service";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {NzModalService} from "ng-zorro-antd/modal";
import {Service} from "@app/core/models/gen/service";
import {ServiceService} from "@app/core/services/portal/service.service";
import {ServiceListFilter} from "@app/modules/admin/components/service/service-list-filter.component";
import { EnvironmentService } from '@app/core/services/environment.service';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrl: './service-list.component.less'
})
export class ServiceListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  services: Service[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'order',
  }

  defaultSort: string = 'order';
  isLoading: boolean;
  isFirstLoading: boolean = true;
  serverUrl: string

  fallbackImage = 'assets/images/no-image/no-image-medium.jpg';

  constructor(
    private environmentService: EnvironmentService,
    private route: ActivatedRoute,
    private router: Router,
    private serviceService: ServiceService,
    private sharedService: SharedService,
    private notificationService: NzNotificationService,
    private modalService: NzModalService,
  ) {
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Layanan');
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
    let data$ = this.serviceService.getAllAsync(query);
    let total$ = this.serviceService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.services = data;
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

  onFilterChange(filter: ServiceListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(requirement: Service): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${requirement.name}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(requirement.id)
    })
  }

  delete(id: number) {
    this.serviceService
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
