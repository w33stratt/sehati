import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Announcement } from '@app/core/models/gen/announcement';
import { Carousel } from "@app/core/models/gen/carousel";
import { ServiceCategory } from '@app/core/models/gen/serviceCategory';
import { Query } from "@app/core/models/query";
import { EnvironmentService } from "@app/core/services/environment.service";
import { AnnouncementService } from '@app/core/services/portal/announcement.service';
import { CarouselService } from "@app/core/services/portal/carousel.service";
import { ServiceCategoryService } from '@app/core/services/portal/serviceCategory.service';
import { SharedService } from '@app/core/services/shared.service';
import { OidcSecurityService } from 'angular-auth-oidc-client';
import { NzModalService } from 'ng-zorro-antd/modal';
import { Observable, Subject, forkJoin, takeUntil } from "rxjs";
import { AnnouncementCardComponent } from './announcement-card.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.less']
})
export class HomeComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  carousels: Carousel[] = [];
  serviceCategories: ServiceCategory[] = [];
  announcements: Announcement[] = [];
  totalEntities: number;

  serverUrl: string;
  isFirstLoading: boolean = true;
  isLoading: boolean = true;
  isSubmitting: boolean = false;

  query: Query = {
    sort: 'order',
  }

  fallbackImage = '/assets/images/logo-sehati-nav.png';

  integration: { id: number, name: string, url: string }[] = [
    { id: 1, name: "BKPM", url: "/assets/images/integrated-logo/logo-bkpm.webp" },
    { id: 2, name: "BSRE", url: "/assets/images/integrated-logo/logo-bsre.webp" },
    { id: 3, name: "BSSN", url: "/assets/images/integrated-logo/logo-bssn.webp" },
    { id: 4, name: "Kemenkeu", url: "/assets/images/integrated-logo/logo-kemenkeu.webp" },
    { id: 5, name: "OSS", url: "/assets/images/integrated-logo/logo-oss.webp" },
  ];

  skeletonArray = Array(6).fill(0);

  constructor(
    private router: Router,
    private serviceCategoryService: ServiceCategoryService,
    private environmentService: EnvironmentService,
    private carouselService: CarouselService,
    private announcementService: AnnouncementService,
    private oidcSecurityService: OidcSecurityService,
    private sharedService: SharedService,
    private modalService: NzModalService
  ) { }

  ngOnInit(): void {
    this.sharedService.setTitle("MARITIMHUB");
    this.serverUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.fetchServiceCategories(this.query);
    this.sharedService.getShowAnnouncements()
      .subscribe(value => {
        if (value === true) {
          this.fetchAnnouncements();
        }
      })
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  login(): void {
    this.oidcSecurityService.authorize();
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.carouselService.getAllAsync(query);
    let total$ = this.carouselService.countAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.carousels = data;
        this.totalEntities = total;
        this.isLoading = false;
      });
  }

  fetchServiceCategories(query: Query): void {
    this.isLoading = true;

    this.serviceCategoryService
      .getAllPublishedAsync(query)
      .subscribe({
        next: (data) => {
          this.serviceCategories = data;
        },
        error: (err) => {
          console.error('Error fetching service categories:', err);
        },
        complete: () => {
          this.isLoading = false;
        }
      });
  }

  handleCategorySelectByCategoryId(serviceCategoryId: number): void {
    this.router.navigate(['/services'], { queryParams: { serviceCategoryId } });
  }

  fetchAnnouncements(): void {
    const query: Query = {
      isActive: true,
      sort: 'order'
    };

    this.isLoading = true;

    this.announcementService
      .getAllPublishedAsync(query)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: (data) => {
          this.announcements = data;
          if (this.announcements.length > 0) {
            this.showAnnouncementModals(this.announcements);
          }
        },
        error: (err) => {
          console.error('Error fetching announcements:', err);
        },
        complete: () => {
          this.isLoading = false;
        },
      });
  }

  showAnnouncementModals(announcements: Announcement[]): void {
    announcements.forEach((announcement) => {
      const modal = this.modalService.create<AnnouncementCardComponent>({
        nzTitle: 'Pengumuman',
        nzContent: AnnouncementCardComponent,
        nzViewContainerRef: null,
        nzWidth: '50%',
        nzStyle: {
          position: 'absolute',
          top: '25%',
          left: '25%',
        },
        nzFooter: [
          {
            label: 'Tutup',
            onClick: () => modal.destroy(),
          },
        ],
      });

      const instance = modal.getContentComponent();
      instance.announcement = announcement;

      modal.afterClose.subscribe(() => {
        this.sharedService.setShowAnnouncements(false);
      });
    });
  }

}
