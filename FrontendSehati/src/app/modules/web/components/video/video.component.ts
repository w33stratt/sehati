import {Component, OnDestroy, OnInit} from '@angular/core';
import {Location} from "@angular/common";
import {Query} from "@app/core/models/query";
import {forkJoin} from "rxjs";
import {Tutorial} from "@app/core/models/gen/tutorial";
import {TutorialService} from "@app/core/services/portal/tutorial.service";
import {EnvironmentService} from "@app/core/services/environment.service";
import { SharedService } from '@app/core/services/shared.service';

@Component({
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrl: './video.component.less'
})
export class VideoComponent implements OnInit, OnDestroy {

  videos: Tutorial[] = [];
  totalEntities: number;

  query: Query = {
    page: 1,
    perPage: 1000,
    sort: 'order',
  }

  defaultSort: string = 'order';
  isLoading: boolean = true;
  
  servicePortalUrl: string;

  constructor(
    private location: Location,
    private tutorialService: TutorialService,
    private environmentService: EnvironmentService,
    private sharedService: SharedService
  ) {    
  }

  ngOnInit(): void {
    this.sharedService.setTitle("Panduan");
    this.servicePortalUrl = this.environmentService.getEnvironment().servicePortalUrl;
    this.fetch(this.query);
  }

  ngOnDestroy(): void {
    this.sharedService.setTitle(null);
  }

  fetch(query: Query): void {
    this.isLoading = true;
    let data$ = this.tutorialService.getAllPublishedAsync(query);
    let total$ = this.tutorialService.countPublishedAsync(query);

    forkJoin([data$, total$])
      .subscribe(([data, total]) => {
        this.videos = data;
        this.totalEntities = total;
        this.isLoading = false;
      });
  }

  back(): void {
    this.location.back();
  }
}
