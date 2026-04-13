import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { getNzSortString } from "@app/core/helpers/sort";
import { Faq } from "@app/core/models/gen/faq";
import { Query } from "@app/core/models/query";
import { FaqService } from "@app/core/services/portal/faq.service";
import { SharedService } from "@app/core/services/shared.service";
import { FaqListFilter } from "@app/modules/admin/components/faq/faq-list-filter.component";
import { GenericFilter } from "@app/shared/components/search-filter/search-filter.component";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";

@Component({
  selector: 'app-faq-list',
  templateUrl: './faq-list.component.html',
  styleUrl: './faq-list.component.less'
})
export class FaqListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  faqs: Faq[] = [];
  totalEntities: number;
  filterObject: GenericFilter = {};

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'order',
  }

  defaultSort: string = 'order';
  isLoading: boolean;
  isFirstLoading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private faqService: FaqService,
    private sharedService: SharedService,
    private notificationService: NzNotificationService,
    private modalService: NzModalService,
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar FAQ');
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
    let data$ = this.faqService.getAllAsync(query);
    let total$ = this.faqService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.faqs = data;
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

  onFilterChange(filter: FaqListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(faq: Faq): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${faq.question}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(faq.id)
    })
  }

  delete(id: number) {
    this.faqService
      .deleteAsync(id)
      .subscribe((result) => {
        if (result === id) {
          this.notificationService.success(null, 'Penghapusan berhasil.');
          this.fetch(this.query);
        }
      });
  }

  handleFilterChange(filter: GenericFilter): void {
    const FaqListFilter: FaqListFilter = {
      keywords: filter.keywords,
    };
    this.onFilterChange(FaqListFilter);
  }

}
