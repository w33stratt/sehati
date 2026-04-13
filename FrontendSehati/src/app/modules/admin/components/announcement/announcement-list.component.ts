import { Component, OnDestroy, OnInit } from "@angular/core";
import { getNzSortString } from "@app/core/helpers/sort";
import { Announcement } from "@app/core/models/gen/announcement";
import { SehatiRole } from "@app/core/models/gen/sehatiRole";
import { Query } from "@app/core/models/query";
import { EnvironmentService } from "@app/core/services/environment.service";
import { AnnouncementService } from "@app/core/services/portal/announcement.service";
import { SharedService } from "@app/core/services/shared.service";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzNotificationService } from "ng-zorro-antd/notification";
import { NzTableQueryParams } from "ng-zorro-antd/table";
import { Subject, debounceTime, forkJoin, takeUntil } from "rxjs";
import { AnnouncementListFilter } from "./announcement-list-filter.component";
import { ActivatedRoute, Router } from "@angular/router";
import { GenericFilter } from "@app/shared/components/search-filter/search-filter.component";

@Component({
  selector: 'app-announcement-list',
  styleUrls: ['./announcement-list.component.less'],
  templateUrl: './announcement-list.component.html'
})
export class AnnouncementListComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();


  filterObject: GenericFilter = {};
  announcements: Announcement[] = [];
  totalEntities: number;
  
  serverUrl: string;
  isFirstLoading: boolean = true;
  isLoading: boolean;
  isSubmitting: boolean = false;
  
  query: Query = {
    page: 1,
    perPage: 20,
    keywords: null,
    sort: 'order',
  }

  defaultSort: string = 'order';

  constructor(
    private announcementService: AnnouncementService,
    private environmentService: EnvironmentService,
    private notification: NzNotificationService,    
    private modalService: NzModalService,
    private sharedService: SharedService,
    private router: Router,
    private route: ActivatedRoute    
  ) {
  }

  ngOnInit(): void {
    this.sharedService.setTitle('Daftar Pengumuman');
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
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
    let data$ = this.announcementService.getAllAsync(query);
    let total$ = this.announcementService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.announcements = data;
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

  onFilterChange(filter: AnnouncementListFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }
/*
  onFilterChange(filter: any): void {
    let data = {};
    
    Object.keys(filter).forEach(key => {
      if (filter[key] !== null && filter[key] !== undefined)
        data[key] = filter[key];      
    });

    this.query.data = data;
    this.fetch(this.query);
  }
  */

  confirmDelete(announcement: Announcement): void {
    this.modalService.confirm({
      nzTitle: 'Konfirmasi Penghapusan',
      nzContent: `Apakah anda yakin ingin menghapus ${announcement.title}?`,
      nzOkText: 'OK',
      nzOkDanger: true,
      nzCancelText: 'Batal',
      nzOnOk: () => this.delete(announcement)
    })
  }

  delete(announcement: Announcement): void {
    this.announcementService
      .deleteAsync(announcement.id)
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

  handleFilterChange(filter: GenericFilter): void {
    const AnnouncementListFilter: AnnouncementListFilter = {
      keywords: filter.keywords,
    };

    this.onFilterChange(AnnouncementListFilter);
  }
}