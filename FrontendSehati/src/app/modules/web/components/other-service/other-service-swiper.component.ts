import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ExternalLink } from '@app/core/models/gen/externalLink';
import { Query } from '@app/core/models/query';
import { EnvironmentService } from '@app/core/services/environment.service';
import { ExternalLinkService } from '@app/core/services/portal/externalLink.service';
import { Subject, takeUntil } from 'rxjs';
import { SwiperContainer } from 'swiper/element';

@Component({
  selector: 'app-other-service-swiper',
  templateUrl: './other-service-swiper.component.html',
  styleUrl: './other-service-swiper.component.less'
})
export class OtherServiceSwiperComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  servicePortalUrl: string;
  externalLinks: ExternalLink[] = [];
  isLoading: boolean = false;

  query: Query = {
    page: 1,
    perPage: 20,
    keywords: null,
    sort: 'order',
  }

  constructor(
    private environmentService: EnvironmentService,
    private externalLinkService: ExternalLinkService
  ) {
  }

  ngOnInit(): void {    
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.fetch(this.query);
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  fetch(query: Query): void {
    this.isLoading = true;
    this.externalLinkService
      .getAllPublishedAsync(query)
      .subscribe(externalLinks => {
        this.externalLinks = externalLinks;
        this.isLoading = false;
      });
  }
}
