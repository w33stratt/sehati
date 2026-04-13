import { Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Carousel } from "@app/core/models/gen/carousel";
import { Query } from "@app/core/models/query";
import { EnvironmentService } from "@app/core/services/environment.service";
import { CarouselService } from "@app/core/services/portal/carousel.service";
import { Subject, takeUntil } from "rxjs";
import { SwiperContainer } from "swiper/element";
import { SwiperOptions } from "swiper/types";

@Component({
  selector: 'app-swiper',
  styleUrls: ['./swiper.component.less'],
  templateUrl: './swiper.component.html',
})
export class SwiperComponent implements OnInit, OnDestroy {
  destroyed$: Subject<void> = new Subject();

  @Input() title: string = '';

  servicePortalUrl: string;
  fallbackImage = 'assets/images/no-image/feedback-swiper.jpg';
  index$: Subject<number> = new Subject<number>();

  swiperConfig: SwiperOptions = {
    loop: true,
    pagination: true,
    navigation: true,
    autoplay: true,
    speed: 2000,
  }

  carousels: Carousel[] = [];
  isLoading: boolean;
  query: Query = {
    page: 1,
    perPage: 20,
    keywords: null,
    sort: 'order',
  }


  constructor(
    private environmentService: EnvironmentService,
    private carouselService: CarouselService,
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
    this.carouselService
      .getAllPublishedAsync(query)
      .subscribe(carousels => {
        this.carousels = carousels;
        this.isLoading = false;
      });
  } 
}
