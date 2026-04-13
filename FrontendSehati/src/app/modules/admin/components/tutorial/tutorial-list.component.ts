import {Component, OnDestroy, OnInit} from '@angular/core';
import {distinctUntilChanged, forkJoin, Subject, takeUntil} from "rxjs";
import {Query} from "@app/core/models/query";
import {ActivatedRoute, Router} from "@angular/router";
import {SharedService} from "@app/core/services/shared.service";
import {NzTableQueryParams} from "ng-zorro-antd/table";
import {getNzSortString} from "@app/core/helpers/sort";
import {NzNotificationService} from "ng-zorro-antd/notification";
import {Tutorial} from "@app/core/models/gen/tutorial";
import {TutorialService} from "@app/core/services/portal/tutorial.service";
import {TutorialListFilter} from "@app/modules/admin/components/tutorial/tutorial-list-filter.component";
import {NzModalService} from "ng-zorro-antd/modal";
import { GenericFilter } from "@app/shared/components/search-filter/search-filter.component";
import { EnvironmentService } from '@app/core/services/environment.service';

@Component({
  selector: 'app-tutorial-list',
  templateUrl: './tutorial-list.component.html',
  styleUrl: './tutorial-list.component.less'
})
export class TutorialListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  tutorials: Tutorial[] = [];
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
  isModalVisible: boolean = false;

  servicePortalUrl: string;
  selectedTutorial: Tutorial;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private environmentService: EnvironmentService,
    private tutorialService: TutorialService,
    private sharedService: SharedService,
    private notificationService: NzNotificationService,
    private modalService: NzModalService,
  ) {
  }

  ngOnInit(): void {
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.sharedService.setTitle('Daftar Video Tutorial');
    this.setQueryParamsListener();
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  setQueryParamsListener(): void {
    this.route.queryParams
      .pipe(
        takeUntil(this.destroyed$),
        distinctUntilChanged()
      )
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
    let data$ = this.tutorialService.getAllAsync(query);
    let total$ = this.tutorialService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.tutorials = data;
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

  onFilterChange(filter: TutorialListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  confirmDelete(tutorial: Tutorial): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${tutorial.name}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(tutorial.id)
    })
  }

  delete(id: number) {
    this.tutorialService.deleteAsync(id)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((result) => {
        if (result === id) {
          this.notificationService.success('Sukses', 'Sukses menghapus video tutorial.');
          this.fetch(this.query);
        }
      });
  }

  showModal(content: Tutorial): void {
    this.selectedTutorial = content;
    this.isModalVisible = true;
  }

  handleOk(): void {
    this.selectedTutorial = null;
    this.isModalVisible = false;
  }

  handleCancel(): void {
    this.selectedTutorial = null;
    this.isModalVisible = false;
  }

  handleFilterChange(filter: GenericFilter): void {
    const TutorialListFilter: TutorialListFilter = {
      keywords: filter.keywords,
    };
    this.onFilterChange(TutorialListFilter);
  }

}
