import {Component, OnDestroy, OnInit} from '@angular/core';
import {debounceTime, forkJoin, Subject, takeUntil} from "rxjs";
import {Service} from "@app/core/models/gen/service";
import {Query} from "@app/core/models/query";
import {ActivatedRoute, Router} from "@angular/router";
import {ServiceService} from "@app/core/services/portal/service.service";
import {SharedService} from "@app/core/services/shared.service";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {NzModalService} from "ng-zorro-antd/modal";
import {NzTableQueryParams} from "ng-zorro-antd/table";
import {getNzSortString} from "@app/core/helpers/sort";
import {ServiceDocument} from "@app/core/models/gen/serviceDocument";
import {ServiceDocumentService} from "@app/core/services/portal/serviceDocument.service";
import {
  ServiceDocumentListFilter
} from "@app/modules/admin/components/service-document/service-document-list-filter.component";
import {EnvironmentService} from "@app/core/services/environment.service";

@Component({
  selector: 'app-service-document',
  templateUrl: './service-document-list.component.html',
  styleUrl: './service-document-list.component.less'
})
export class ServiceDocumentListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  serviceDocuments: ServiceDocument[] = [];
  service: Service;
  totalEntities: number;
  serviceId: number;

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'id',
  }

  defaultSort: string = 'id';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  serverUrl: string;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceService: ServiceService,
    private serviceDocumentService: ServiceDocumentService,
    private sharedService: SharedService,
    private notificationService: NzNotificationService,
    private modalService: NzModalService,
    private environmentService: EnvironmentService,
  ) {
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
  }

  ngOnInit(): void {
    this.serviceId = parseInt(this.route.snapshot.params['serviceId']);
    this.serviceId && this.serviceService
      .getAsync(this.serviceId)
      .subscribe(service => {
        this.sharedService.setTitle(`Daftar Persyaratan Dokumen - ${service.name}`);

        this.service = service;
      });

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

    query.serviceId = this.serviceId;
    let data$ = this.serviceDocumentService.getAllAsync(query);
    let total$ = this.serviceDocumentService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.serviceDocuments = data;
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

  onFilterChange(filter: ServiceDocumentListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(serviceDocument: ServiceDocument): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${serviceDocument.title}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(serviceDocument.id)
    })
  }

  delete(id: number) {
    this.serviceDocumentService
      .deleteAsync(id)
      .subscribe((result) => {
        if (result === id) {
          this.notificationService.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        }
      });
  }
}
