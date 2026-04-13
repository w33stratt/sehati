import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Faq } from '@app/core/models/gen/faq';
import { Query } from '@app/core/models/query';
import { FaqService } from '@app/core/services/portal/faq.service';
import { SharedService } from '@app/core/services/shared.service';
import { GenericFilter } from '@app/shared/components/search-filter/search-filter.component';
import { NzTableQueryParams } from 'ng-zorro-antd/table';
import { Subject, takeUntil } from 'rxjs';
import { FaqListFilter } from './faq-filter.component';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.less'],
})
export class FaqComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  filterObject: GenericFilter = {};
  faqs: Faq[] = [];

  query: Query = {
    page: 1,
    perPage: 20,
    sort: 'order',
    isPublished: true,
  }

  isLoading: boolean = true;
  isFirstLoading: boolean = true;
  defaultSort: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private sharedService: SharedService,
    private faqService: FaqService,
  ) {

  }
  ngOnInit(): void {
    this.sharedService.setTitle('Pertanyaan Umum');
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
        let { page, perPage, questions, sort, ...rest } = params;

        this.query = {
          page: parseInt(page) || this.query.page,
          perPage: parseInt(perPage) || this.query.perPage,
          sort: sort || this.query.sort,
          questions: questions || '',
          isPublished: this.query.isPublished,
          ...rest
        };

        this.fetch(this.query);
      });
  }

  fetch(query: Query): void {
    this.isLoading = true;
    this.faqService
      .getAllPublishedAsync(query)
      .subscribe({
        next: (data) => {
          this.faqs = data;
          this.isLoading = false;
        },
        error: (error) => {
          this.isLoading = false;
        }
      });
  }

  onQueryParamsChange(params: NzTableQueryParams): void {
    if (this.isFirstLoading) {
      this.isFirstLoading = false;
      return;
    }

    this.query.page = params.pageIndex;
    this.query.perPage = params.pageSize;

    let queryParams = { page: this.query.page, perPage: this.query.perPage };
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' })
  }

  onFilterChange(filter: FaqListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  handleFilterChange(filter: GenericFilter): void {
    const FaqListFilter: FaqListFilter = {
      questions: filter.keywords,
    };
    this.onFilterChange(FaqListFilter);
  }

}
