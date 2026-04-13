import { Component, OnInit, OnDestroy, Output, EventEmitter, Input, SimpleChanges, HostListener } from '@angular/core';
import { debounceTime, Subject, takeUntil } from 'rxjs';
import { ServiceCategory } from '@app/core/models/gen/serviceCategory';
import { Service } from '@app/core/models/gen/service';
import { ServiceCategoryService } from '@app/core/services/portal/serviceCategory.service';
import { ServiceService } from '@app/core/services/portal/service.service';
import { EnvironmentService } from '@app/core/services/environment.service';
import { Query } from '@app/core/models/query';
import { ActivatedRoute, Router } from '@angular/router';
import { ServiceListFilter } from '@app/modules/admin/components/service/service-list-filter.component';
import { ServicesFilter } from './services-filter.component';
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.less']
})
export class ServicesComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();
  @Input() selectedTabIndex: number;

  isCollapsed = false;
  position: 'top' | 'left' = 'left'; // Default position  
  
  serviceCategories: ServiceCategory[] = [];
  services: Service[] = [];
  serverUrl: string;

  isFirstLoading: boolean = true;
  isLoading: boolean = true;
  fallbackImage = 'assets/images/logo-sehati-nav.png';

  query: Query = {
    sort: 'order',
  }

  skeletonArray = Array(9).fill(0);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceService: ServiceService,
    private environmentService: EnvironmentService,
    private sharedService: SharedService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle("Layanan");
    this.selectedTabIndex = this.selectedTabIndex - 1;
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.updateTabPosition();
    this.setQueryParamsListener();
  }

  ngOnDestroy() {    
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

        this.fetchServices(this.query);
      });
  }

  onQueryParamsChange(params: any): void {
    if (this.isFirstLoading) {
      this.isFirstLoading = false;
      return;
    }

    this.query.page = params.pageIndex;
    this.query.perPage = params.pageSize;
    let queryParams = { page: this.query.page, perPage: this.query.perPage};
    this.router.navigate([], { queryParams: queryParams, queryParamsHandling: 'merge' })
  }

  onFilterChange(filter: ServicesFilter): void {
    this.router.navigate([], { queryParams: filter, queryParamsHandling: 'merge' });
  }

  fetchServices(query: Query): void {
    this.serviceService
      .getAllPublishedAsync(query)
      .pipe(takeUntil(this.destroyed$))
      .subscribe((data) => {
        this.services = data;
        this.isLoading = false;        
      });
  }

  getColorByCategoryId(id: number): string {
    const categoryColors = {
      1: 'magenta',
      2: 'volcano',
      3: 'orange',
      4: 'green',
      5: 'cyan',
      6: 'blue',
    };
    return categoryColors[id] || 'red'; // Warna default jika ID tidak ditemukan
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.updateTabPosition();
  }

  updateTabPosition(): void {
    const screenWidth = window.innerWidth;
    this.position = screenWidth < 820 ? 'top' : 'left';
  } 

  toggleCollapsed(): void {
    this.isCollapsed = !this.isCollapsed;
  }
}
